import { SUPPORT_EMAIL } from "./constants";

export interface PublicDeletionActionState {
  status: "idle" | "success" | "partial_cleanup" | "error";
  message: string;
  jobReference?: string | null;
}

export interface AccountDeletionConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
}

export interface AccountDeletionDeps {
  fetchImpl?: typeof fetch;
  nowMs?: () => number;
  config?: Partial<AccountDeletionConfig>;
  rateLimitMap?: Map<string, number[]>;
}

const THROTTLE_WINDOW_MS = 60_000;
const MAX_ATTEMPTS_PER_WINDOW = 5;
const EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const CONFIRM_PHRASE = "DELETE MY ACCOUNT";
const UPSTREAM_TIMEOUT_MS = 20_000;

// NOTE: Per-isolate best-effort throttle only. In serverless deployments (e.g. Vercel /
// OpenNext isolates), memory is not shared across cold starts or concurrent instances.
// Distributed abuse protection relies on Supabase Auth upstream limits + WAF rate limiting.
const defaultAttemptsByAccount = new Map<string, number[]>();

export function verifySameOriginHeaders(
  originHeader: string | null,
  hostHeader: string | null,
  forwardedHostHeader: string | null
): boolean {
  if (!originHeader) {
    return false;
  }
  const targetHost = (forwardedHostHeader || hostHeader || "").trim().toLowerCase();
  if (!targetHost) {
    return false;
  }
  try {
    const parsedOrigin = new URL(originHeader);
    return parsedOrigin.host.toLowerCase() === targetHost;
  } catch {
    return false;
  }
}

function normalizeBaseUrl(rawUrl: string | undefined): string {
  return (rawUrl || "").trim().replace(/\/+$/, "");
}

function isLoopbackUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "localhost" ||
      parsed.hostname === "::1"
    );
  } catch {
    return false;
  }
}

function extractJwtRole(token: string): string | null {
  try {
    const parts = token.split(".");
    if (parts.length < 2 || !parts[1]) return null;
    const normalized = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
    const decoded = JSON.parse(Buffer.from(padded, "base64").toString("utf8")) as {
      role?: unknown;
    };
    return typeof decoded.role === "string" ? decoded.role.toLowerCase() : null;
  } catch {
    return null;
  }
}

export function validateDeletionBackendConfig(
  rawUrl?: string,
  rawAnonKey?: string
): AccountDeletionConfig | null {
  const supabaseUrl = normalizeBaseUrl(rawUrl);
  const supabaseAnonKey = (rawAnonKey || "").trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(supabaseUrl);
  } catch {
    return null;
  }

  const isLocal = isLoopbackUrl(supabaseUrl);
  if (parsedUrl.protocol !== "https:" && !(isLocal && parsedUrl.protocol === "http:")) {
    return null;
  }

  const lowerKey = supabaseAnonKey.toLowerCase();
  if (
    lowerKey.length < 20 ||
    lowerKey.includes("service_role") ||
    lowerKey.includes("placeholder")
  ) {
    return null;
  }

  const jwtRole = extractJwtRole(supabaseAnonKey);
  if (jwtRole === "service_role") {
    return null;
  }

  return { supabaseUrl, supabaseAnonKey };
}

export function isAccountDeletionRateLimited(
  normalizedEmail: string,
  nowMs: number,
  attemptsMap: Map<string, number[]> = defaultAttemptsByAccount
): boolean {
  const key = normalizedEmail.trim().toLowerCase();
  const recent = (attemptsMap.get(key) ?? []).filter(
    (ts) => nowMs - ts < THROTTLE_WINDOW_MS
  );

  if (recent.length >= MAX_ATTEMPTS_PER_WINDOW) {
    attemptsMap.set(key, recent);
    return true;
  }

  recent.push(nowMs);
  attemptsMap.set(key, recent);

  if (attemptsMap.size > 500) {
    for (const [entryKey, timestamps] of attemptsMap.entries()) {
      const fresh = timestamps.filter((ts) => nowMs - ts < THROTTLE_WINDOW_MS);
      if (fresh.length === 0) {
        attemptsMap.delete(entryKey);
      } else {
        attemptsMap.set(entryKey, fresh);
      }
    }
  }

  return false;
}

export function clearRateLimitsForTests(
  attemptsMap: Map<string, number[]> = defaultAttemptsByAccount
): void {
  attemptsMap.clear();
}

export async function executePublicAccountDeletion(
  formData: FormData,
  deps: AccountDeletionDeps = {}
): Promise<PublicDeletionActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPhrase = String(formData.get("confirmPhrase") ?? "").trim();
  const acknowledged = formData.get("acknowledged");

  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      status: "error",
      message: "Enter a valid registered email address.",
    };
  }

  if (!password) {
    return {
      status: "error",
      message: "Enter your Merostay password to verify account ownership.",
    };
  }

  if (confirmPhrase !== CONFIRM_PHRASE) {
    return {
      status: "error",
      message: `Type ${CONFIRM_PHRASE} exactly to authorize permanent account deletion.`,
    };
  }

  if (acknowledged !== "on") {
    return {
      status: "error",
      message: "Confirm that you understand account deletion is permanent and irreversible.",
    };
  }

  const now = (deps.nowMs ?? Date.now)();
  const attemptsMap = deps.rateLimitMap ?? defaultAttemptsByAccount;
  if (isAccountDeletionRateLimited(email, now, attemptsMap)) {
    return {
      status: "error",
      message: "Too many verification attempts. Please wait one minute before trying again.",
    };
  }

  const rawUrl = deps.config?.supabaseUrl ?? process.env.SUPABASE_URL;
  const rawAnonKey = deps.config?.supabaseAnonKey ?? process.env.SUPABASE_ANON_KEY;
  const validatedConfig = validateDeletionBackendConfig(rawUrl, rawAnonKey);

  if (!validatedConfig) {
    return {
      status: "error",
      message: `Web account deletion service is unavailable right now. Please delete from the app or email ${SUPPORT_EMAIL}.`,
    };
  }

  const fetchFn = deps.fetchImpl ?? fetch;

  // 1. Verify account ownership directly via Supabase Auth Password Grant
  let accessToken: string | null = null;
  try {
    const authRes = await fetchFn(
      `${validatedConfig.supabaseUrl}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        headers: {
          apikey: validatedConfig.supabaseAnonKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        cache: "no-store",
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      }
    );

    if (authRes.status === 429) {
      return {
        status: "error",
        message: "Too many authentication requests. Please wait and try again.",
      };
    }

    const authJson = (await authRes.json().catch(() => ({}))) as {
      access_token?: unknown;
    };

    if (
      !authRes.ok ||
      typeof authJson.access_token !== "string" ||
      !authJson.access_token
    ) {
      return {
        status: "error",
        message: `Verification failed. Check your email and password, or contact ${SUPPORT_EMAIL} for manual deletion assistance.`,
      };
    }

    accessToken = authJson.access_token;
  } catch {
    return {
      status: "error",
      message: `Unable to reach verification service. Please try again or contact ${SUPPORT_EMAIL}.`,
    };
  }

  // 2. Call the hardened delete-account Edge Function using strictly caller's verified JWT
  try {
    const deleteRes = await fetchFn(
      `${validatedConfig.supabaseUrl}/functions/v1/delete-account`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          apikey: validatedConfig.supabaseAnonKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ source: "web_portal" }),
        cache: "no-store",
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      }
    );

    const deleteJson = (await deleteRes.json().catch(() => ({}))) as {
      status?: unknown;
      account_deleted?: unknown;
      job_id?: unknown;
      code?: unknown;
      error?: unknown;
    };

    if (!deleteRes.ok || deleteJson.account_deleted !== true) {
      const code = typeof deleteJson.code === "string" ? deleteJson.code : "";
      if (code === "SOLE_ADMIN_PROTECTED" || code === "SOLE_ADMIN_LOCKED") {
        return {
          status: "error",
          message:
            "This account holds sole active administrator safeguards and cannot be self-deleted online.",
        };
      }
      if (code === "DELETION_IN_PROGRESS") {
        return {
          status: "error",
          message:
            "Account deletion is already in progress. Please wait a moment and check again before retrying.",
        };
      }
      if (code === "REAUTH_REQUIRED") {
        return {
          status: "error",
          message:
            `Fresh authentication or multi-factor verification is required before account deletion. Please delete inside the Android app or email ${SUPPORT_EMAIL}.`,
        };
      }
      return {
        status: "error",
        message: `Unable to complete automatic account deletion right now. Please try again or contact ${SUPPORT_EMAIL}.`,
      };
    }

    const jobReference =
      typeof deleteJson.job_id === "string" && deleteJson.job_id.length >= 8
        ? deleteJson.job_id.slice(0, 8)
        : null;

    if (deleteJson.status === "partial_cleanup") {
      return {
        status: "partial_cleanup",
        message:
          "Your Merostay account, authentication identity, and active records have been permanently deleted. Any remaining media files are queued for background erasure.",
        jobReference,
      };
    }

    return {
      status: "success",
      message:
        "Your Merostay account, profile, property listings, optional verification documents, and personal data have been permanently deleted.",
      jobReference,
    };
  } catch {
    return {
      status: "error",
      message: `Network error contacting account deletion service. Please try again or contact ${SUPPORT_EMAIL}.`,
    };
  }
}
