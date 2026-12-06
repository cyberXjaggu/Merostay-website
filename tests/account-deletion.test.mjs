import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadCompiledDeletionModule() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "merostay-web-test-"));
  const files = [
    path.resolve("src/lib/constants.ts"),
    path.resolve("src/lib/account-deletion.ts"),
  ];

  const program = ts.createProgram(files, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    moduleResolution: ts.ModuleResolutionKind.Node10,
    esModuleInterop: true,
    strict: true,
    outDir: tmpDir,
    rootDir: path.resolve("src/lib"),
    skipLibCheck: true,
  });

  const emitResult = program.emit();
  const diagnostics = ts.getPreEmitDiagnostics(program).concat(emitResult.diagnostics);
  if (diagnostics.length > 0) {
    throw new Error(
      diagnostics.map((d) => ts.flattenDiagnosticMessageText(d.messageText, "\n")).join("\n")
    );
  }

  return {
    mod: require(path.join(tmpDir, "account-deletion.js")),
    cleanup: () => fs.rmSync(tmpDir, { recursive: true, force: true }),
  };
}

function makeForm(overrides = {}) {
  const fd = new FormData();
  fd.set("email", overrides.email ?? "synthetic.user@example.com");
  fd.set("password", overrides.password ?? "CorrectPass#2026");
  fd.set("confirmPhrase", overrides.confirmPhrase ?? "DELETE MY ACCOUNT");
  if (overrides.acknowledged !== null) {
    fd.set("acknowledged", overrides.acknowledged ?? "on");
  }
  return fd;
}

const VALID_ANON_JWT = [
  Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url"),
  Buffer.from(JSON.stringify({ role: "anon", ref: "hnmqrviyzvwwofcdcohn" })).toString("base64url"),
  "syntheticSignature1234567890",
].join(".");

const FORBIDDEN_SERVICE_JWT = [
  Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url"),
  Buffer.from(JSON.stringify({ role: "service_role", ref: "hnmqrviyzvwwofcdcohn" })).toString("base64url"),
  "syntheticSignature1234567890",
].join(".");

test("validateDeletionBackendConfig rejects missing, insecure non-local HTTP, and service_role keys", () => {
  const { mod, cleanup } = loadCompiledDeletionModule();
  try {
    assert.equal(mod.validateDeletionBackendConfig("", VALID_ANON_JWT), null);
    assert.equal(
      mod.validateDeletionBackendConfig("http://hnmqrviyzvwwofcdcohn.supabase.co", VALID_ANON_JWT),
      null
    );
    assert.equal(
      mod.validateDeletionBackendConfig("https://hnmqrviyzvwwofcdcohn.supabase.co", FORBIDDEN_SERVICE_JWT),
      null
    );
    assert.equal(
      mod.validateDeletionBackendConfig(
        "https://hnmqrviyzvwwofcdcohn.supabase.co",
        "eyJ_fake_service_role_leak"
      ),
      null
    );

    const okProd = mod.validateDeletionBackendConfig(
      "https://hnmqrviyzvwwofcdcohn.supabase.co/",
      VALID_ANON_JWT
    );
    assert.deepEqual(okProd, {
      supabaseUrl: "https://hnmqrviyzvwwofcdcohn.supabase.co",
      supabaseAnonKey: VALID_ANON_JWT,
    });

    const okLocal = mod.validateDeletionBackendConfig("http://127.0.0.1:54321", VALID_ANON_JWT);
    assert.deepEqual(okLocal, {
      supabaseUrl: "http://127.0.0.1:54321",
      supabaseAnonKey: VALID_ANON_JWT,
    });
  } finally {
    cleanup();
  }
});

test("executePublicAccountDeletion fails closed on invalid inputs, unacknowledged checkbox, missing env, and brute-force rate limit", async () => {
  const { mod, cleanup } = loadCompiledDeletionModule();
  const attempts = new Map();
  let calledFetch = false;

  try {
    const badPhrase = await mod.executePublicAccountDeletion(
      makeForm({ confirmPhrase: "delete my account" }),
      {
        rateLimitMap: attempts,
        fetchImpl: async () => {
          calledFetch = true;
          throw new Error("should not call upstream");
        },
      }
    );
    assert.equal(badPhrase.status, "error");
    assert.equal(calledFetch, false);

    const noAck = await mod.executePublicAccountDeletion(makeForm({ acknowledged: null }), {
      rateLimitMap: attempts,
    });
    assert.equal(noAck.status, "error");
    assert.equal(calledFetch, false);

    const missingEnv = await mod.executePublicAccountDeletion(makeForm(), {
      rateLimitMap: new Map(),
      config: { supabaseUrl: "", supabaseAnonKey: "" },
    });
    assert.equal(missingEnv.status, "error");
    assert.match(missingEnv.message, /unavailable/i);

    const rlMap = new Map();
    for (let i = 0; i < 5; i++) {
      await mod.executePublicAccountDeletion(makeForm({ email: "victim@example.com" }), {
        rateLimitMap: rlMap,
        nowMs: () => 1_000_000,
        config: { supabaseUrl: "", supabaseAnonKey: "" },
      });
    }
    const sixth = await mod.executePublicAccountDeletion(
      makeForm({ email: "VICTIM@example.com" }),
      {
        rateLimitMap: rlMap,
        nowMs: () => 1_010_000,
        config: { supabaseUrl: "https://hnmqrviyzvwwofcdcohn.supabase.co", supabaseAnonKey: VALID_ANON_JWT },
        fetchImpl: async () => {
          calledFetch = true;
          throw new Error("rate limit should short-circuit before network");
        },
      }
    );
    assert.equal(sixth.status, "error");
    assert.match(sixth.message, /too many verification attempts/i);
    assert.equal(calledFetch, false);
  } finally {
    cleanup();
  }
});

test("executePublicAccountDeletion synthetic HTTP flow: password grant -> delete-account JWT only, plus negative cases", async () => {
  const { mod, cleanup } = loadCompiledDeletionModule();
  const observedRequests = [];

  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      const bodyStr = Buffer.concat(chunks).toString("utf8");
      const parsedBody = bodyStr ? JSON.parse(bodyStr) : {};
      observedRequests.push({
        url: req.url,
        method: req.method,
        headers: req.headers,
        body: parsedBody,
      });

      if (req.url === "/auth/v1/token?grant_type=password") {
        assert.equal(req.headers.apikey, VALID_ANON_JWT);
        if (parsedBody.password !== "CorrectPass#2026") {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "invalid_grant", error_description: "Invalid login credentials" }));
          return;
        }
        const token =
          parsedBody.email === "admin.locked@example.com"
            ? "jwt_admin_locked"
            : parsedBody.email === "busy.user@example.com"
            ? "jwt_in_progress"
            : parsedBody.email === "mfa.user@example.com"
            ? "jwt_mfa_reauth"
            : parsedBody.email === "partial.user@example.com"
            ? "jwt_partial_cleanup"
            : "jwt_fresh_user_token";
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ access_token: token, token_type: "bearer" }));
        return;
      }

      if (req.url === "/functions/v1/delete-account") {
        assert.equal(req.headers.apikey, VALID_ANON_JWT);
        assert.deepEqual(parsedBody, { source: "web_portal" });
        const authHeader = req.headers.authorization || "";
        if (authHeader === "Bearer jwt_admin_locked") {
          res.writeHead(403, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ code: "SOLE_ADMIN_PROTECTED", error: "Cannot delete sole admin" }));
          return;
        }
        if (authHeader === "Bearer jwt_in_progress") {
          res.writeHead(409, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ code: "DELETION_IN_PROGRESS", error: "Already running" }));
          return;
        }
        if (authHeader === "Bearer jwt_mfa_reauth") {
          res.writeHead(401, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ code: "REAUTH_REQUIRED", error: "MFA required" }));
          return;
        }
        if (authHeader === "Bearer jwt_partial_cleanup") {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              status: "partial_cleanup",
              account_deleted: true,
              job_id: "12345678-aaaa-bbbb-cccc-1234567890ab",
            })
          );
          return;
        }
        if (authHeader === "Bearer jwt_fresh_user_token") {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(
            JSON.stringify({
              status: "completed",
              account_deleted: true,
              job_id: "abcdef12-9999-8888-7777-abcdef123456",
            })
          );
          return;
        }
      }

      res.writeHead(404);
      res.end();
    });
  });

  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  try {
    // 1. Wrong password must stop at auth step and NEVER invoke delete-account
    const wrongPass = await mod.executePublicAccountDeletion(
      makeForm({ email: "wrong.pass@example.com", password: "WrongPassword" }),
      {
        rateLimitMap: new Map(),
        config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
      }
    );
    assert.equal(wrongPass.status, "error");
    assert.equal(
      observedRequests.some((r) => r.url === "/functions/v1/delete-account"),
      false
    );

    // 2. Valid user receives success with short 8-char job reference prefix
    observedRequests.length = 0;
    const okRes = await mod.executePublicAccountDeletion(makeForm(), {
      rateLimitMap: new Map(),
      config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
    });
    assert.equal(okRes.status, "success");
    assert.equal(okRes.jobReference, "abcdef12");
    assert.equal(observedRequests.length, 2);
    assert.equal(observedRequests[1].headers.authorization, "Bearer jwt_fresh_user_token");

    // 3. Partial cleanup surfaces queued media disclosure accurately
    const partialRes = await mod.executePublicAccountDeletion(
      makeForm({ email: "partial.user@example.com" }),
      {
        rateLimitMap: new Map(),
        config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
      }
    );
    assert.equal(partialRes.status, "partial_cleanup");
    assert.equal(partialRes.jobReference, "12345678");

    // 4. Sole active admin rejection fails closed without leaking internal stack
    const adminLocked = await mod.executePublicAccountDeletion(
      makeForm({ email: "admin.locked@example.com" }),
      {
        rateLimitMap: new Map(),
        config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
      }
    );
    assert.equal(adminLocked.status, "error");
    assert.match(adminLocked.message, /sole active administrator/i);

    // 5. Concurrent deletion & MFA reauth rejection codes map cleanly
    const inProgress = await mod.executePublicAccountDeletion(
      makeForm({ email: "busy.user@example.com" }),
      {
        rateLimitMap: new Map(),
        config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
      }
    );
    assert.equal(inProgress.status, "error");
    assert.match(inProgress.message, /already in progress/i);

    const mfaReauth = await mod.executePublicAccountDeletion(
      makeForm({ email: "mfa.user@example.com" }),
      {
        rateLimitMap: new Map(),
        config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
      }
    );
    assert.equal(mfaReauth.status, "error");
    assert.match(mfaReauth.message, /multi-factor/i);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    cleanup();
  }
});

test("CSRF/Origin verification rejects missing or cross-origin headers and accepts trusted hosts", () => {
  const { mod, cleanup } = loadCompiledDeletionModule();
  try {
    assert.equal(mod.verifySameOriginHeaders(null, "merostay-website.vercel.app", null), false);
    assert.equal(
      mod.verifySameOriginHeaders("https://evil.example", "merostay-website.vercel.app", null),
      false
    );
    assert.equal(
      mod.verifySameOriginHeaders("not-a-valid-url", "merostay-website.vercel.app", null),
      false
    );
    assert.equal(
      mod.verifySameOriginHeaders(
        "https://merostay-website.vercel.app",
        "merostay-website.vercel.app",
        null
      ),
      true
    );
    assert.equal(
      mod.verifySameOriginHeaders(
        "https://merostay-website.vercel.app",
        "internal-proxy:3000",
        "merostay-website.vercel.app"
      ),
      true
    );
  } finally {
    cleanup();
  }
});

test("real hardened delete-account Edge contract interop against sibling worker_logic.ts", async () => {
  const realWorkerPath = path.resolve("../../Merostay/supabase/functions/delete-account/worker_logic.ts");
  if (!fs.existsSync(realWorkerPath)) {
    return;
  }

  const tmpWorkerDir = fs.mkdtempSync(path.join(os.tmpdir(), "merostay-edge-contract-"));
  const { mod, cleanup } = loadCompiledDeletionModule();

  try {
    const cdnPath = path.resolve("../../Merostay/supabase/functions/_shared/cdn_purge.ts");
    const prog = ts.createProgram([cdnPath, realWorkerPath], {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      moduleResolution: ts.ModuleResolutionKind.Node10,
      esModuleInterop: true,
      strict: false,
      outDir: tmpWorkerDir,
      rootDir: path.resolve("../../Merostay/supabase/functions"),
      skipLibCheck: true,
    });
    prog.emit();
    const compiledWorkerPath = path.join(tmpWorkerDir, "delete-account", "worker_logic.js");
    fs.writeFileSync(
      compiledWorkerPath,
      fs.readFileSync(compiledWorkerPath, "utf8").replace(/\.\.\/_shared\/cdn_purge\.ts/g, "../_shared/cdn_purge.js"),
      "utf8"
    );
    const { createDeleteAccountHandler } = require(compiledWorkerPath);

    const nowSec = Math.floor(Date.now() / 1000);
    function makeFreshJwt(sub, aal = "aal1") {
      return [
        Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url"),
        Buffer.from(
          JSON.stringify({
            sub,
            session_id: "11111111-1111-4111-8111-111111111111",
            iat: nowSec - 2,
            exp: nowSec + 300,
            aal,
            amr: [{ method: "password", timestamp: nowSec - 1 }],
          })
        ).toString("base64url"),
        "syntheticSig",
      ].join(".");
    }

    const USER_OK = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
    const USER_PARTIAL = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
    const USER_ADMIN = "cccccccc-cccc-4ccc-8ccc-cccccccccccc";
    const USER_MFA = "dddddddd-dddd-4ddd-8ddd-dddddddddddd";

    const handler = createDeleteAccountHandler({
      getCallerFromToken: async (_hdr, tok) => {
        const claims = JSON.parse(Buffer.from(tok.split(".")[1], "base64url").toString("utf8"));
        return { userId: claims.sub, error: null };
      },
      checkSessionFreshness: async (userId) => ({
        data: {
          session_exists: true,
          is_fresh: true,
          session_aal: userId === USER_MFA ? "aal2" : "aal1",
          session_age_seconds: 1,
        },
        error: null,
      }),
      prepareDeletionJob: async (params) => {
        if (params.p_target_user_id === USER_ADMIN) {
          return { data: null, error: { code: "23514", message: "sole active admin" } };
        }
        return {
          data: {
            job_id: "99999999-8888-4777-8666-555555555555",
            lease_token: "lease-xyz",
            target_user_id: params.p_target_user_id,
            targets:
              params.p_target_user_id === USER_PARTIAL
                ? [{ bucket: "property-photos", path: `${USER_PARTIAL}/photo.jpg` }]
                : [],
          },
          error: null,
        };
      },
      renewDeletionLease: async () => ({ ok: true }),
      globalSignOutByJwt: async () => ({ error: null }),
      executeDomainCleanup: async () => ({ data: { anonymized_messages: 1 }, error: null }),
      removeStorageBatch: async () => ({ error: { message: "transient 503" } }),
      enqueueStorageCleanupJobs: async (jobs) => ({ data: jobs.length, error: null }),
      deleteAuthUser: async () => ({ error: null }),
      updateDeletionJob: async () => ({ ok: true }),
      countOpenQueueItems: async () => 0,
      authRetryDelayMs: 0,
    });

    const server = http.createServer((req, res) => {
      const chunks = [];
      req.on("data", (c) => chunks.push(c));
      req.on("end", async () => {
        const body = Buffer.concat(chunks).toString("utf8");
        if (req.url === "/auth/v1/token?grant_type=password") {
          const parsed = JSON.parse(body);
          const uid =
            parsed.email === "partial@example.com"
              ? USER_PARTIAL
              : parsed.email === "admin@example.com"
              ? USER_ADMIN
              : parsed.email === "mfa@example.com"
              ? USER_MFA
              : USER_OK;
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ access_token: makeFreshJwt(uid) }));
          return;
        }
        if (req.url === "/functions/v1/delete-account") {
          const edgeReq = new Request(`http://127.0.0.1${req.url}`, {
            method: req.method,
            headers: req.headers,
            body,
          });
          const edgeRes = await handler(edgeReq);
          res.writeHead(edgeRes.status, Object.fromEntries(edgeRes.headers.entries()));
          res.end(await edgeRes.text());
          return;
        }
        res.writeHead(404);
        res.end();
      });
    });

    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const baseUrl = `http://127.0.0.1:${server.address().port}`;
    try {
      const ok = await mod.executePublicAccountDeletion(makeForm({ email: "ok@example.com" }), {
        rateLimitMap: new Map(),
        config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
      });
      assert.equal(ok.status, "success");
      assert.equal(ok.jobReference, "99999999");

      const partial = await mod.executePublicAccountDeletion(
        makeForm({ email: "partial@example.com" }),
        {
          rateLimitMap: new Map(),
          config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
        }
      );
      assert.equal(partial.status, "partial_cleanup");

      const soleAdmin = await mod.executePublicAccountDeletion(
        makeForm({ email: "admin@example.com" }),
        {
          rateLimitMap: new Map(),
          config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
        }
      );
      assert.equal(soleAdmin.status, "error");
      assert.match(soleAdmin.message, /sole active administrator/i);

      const mfaBlocked = await mod.executePublicAccountDeletion(
        makeForm({ email: "mfa@example.com" }),
        {
          rateLimitMap: new Map(),
          config: { supabaseUrl: baseUrl, supabaseAnonKey: VALID_ANON_JWT },
        }
      );
      assert.equal(mfaBlocked.status, "error");
      assert.match(mfaBlocked.message, /multi-factor/i);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  } finally {
    fs.rmSync(tmpWorkerDir, { recursive: true, force: true });
    cleanup();
  }
});

test("security scan: website client components never expose service_role or SUPABASE env secrets", () => {
  const srcFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) srcFiles.push(full);
    }
  }
  walk(path.resolve("src"));

  for (const file of srcFiles) {
    const content = fs.readFileSync(file, "utf8");
    assert.equal(
      /NEXT_PUBLIC_SUPABASE/i.test(content),
      false,
      `Found NEXT_PUBLIC_SUPABASE in ${file}`
    );
    assert.equal(
      /SUPABASE_SERVICE_ROLE_KEY/i.test(content),
      false,
      `Found SUPABASE_SERVICE_ROLE_KEY in ${file}`
    );
    if (content.includes('"use client"') || content.includes("'use client'")) {
      assert.equal(
        /process\.env\.SUPABASE_/i.test(content),
        false,
        `Client component ${file} accesses server SUPABASE env`
      );
    }
  }
  assert.ok(pathToFileURL(srcFiles[0]));
});
