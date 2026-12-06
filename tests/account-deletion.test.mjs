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
          res.end(JSON.stringify({ code: "SOLE_ADMIN_LOCKED", error: "Cannot delete sole admin" }));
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
  } finally {
    await new Promise((resolve) => server.close(resolve));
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
