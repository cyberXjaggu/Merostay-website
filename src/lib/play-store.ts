import { ANDROID_PACKAGE_ID, GOOGLE_PLAY_URL } from "@/lib/constants";

export interface PlayStoreValidationResult {
  href: string | null;
  isValid: boolean;
  packageId: string | null;
  reason?: string;
}

const ALLOWED_PLAY_HOST = "play.google.com";
const ALLOWED_PLAY_PATH = "/store/apps/details";

export function validateGooglePlayUrl(rawUrl: string): PlayStoreValidationResult {
  const candidate = rawUrl.trim();
  if (!candidate) {
    return {
      href: null,
      isValid: false,
      packageId: null,
      reason: "Google Play URL is not configured.",
    };
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      href: null,
      isValid: false,
      packageId: null,
      reason: "Google Play URL is malformed.",
    };
  }

  if (parsed.protocol !== "https:") {
    return {
      href: null,
      isValid: false,
      packageId: null,
      reason: "Google Play URL must use HTTPS.",
    };
  }

  if (parsed.hostname.toLowerCase() !== ALLOWED_PLAY_HOST) {
    return {
      href: null,
      isValid: false,
      packageId: null,
      reason: "Google Play URL must point to play.google.com.",
    };
  }

  if (parsed.pathname !== ALLOWED_PLAY_PATH) {
    return {
      href: null,
      isValid: false,
      packageId: null,
      reason: "Google Play URL must point to /store/apps/details.",
    };
  }

  const packageId = parsed.searchParams.get("id")?.trim() ?? "";
  if (packageId !== ANDROID_PACKAGE_ID) {
    return {
      href: null,
      isValid: false,
      packageId: packageId || null,
      reason: `Expected Android package ${ANDROID_PACKAGE_ID}.`,
    };
  }

  return {
    href: parsed.toString(),
    isValid: true,
    packageId,
  };
}

export function getValidatedPlayStore(): PlayStoreValidationResult {
  return validateGooglePlayUrl(GOOGLE_PLAY_URL);
}
