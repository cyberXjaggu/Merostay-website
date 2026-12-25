import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

function loadCompiledLibModules() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "merostay-redesign-test-"));
  const files = [
    path.resolve("src/lib/constants.ts"),
    path.resolve("src/lib/play-store.ts"),
    path.resolve("src/lib/site-data.ts"),
    path.resolve("src/lib/qr.ts"),
    path.resolve("src/lib/support-search.ts"),
    path.resolve("src/lib/support-data.ts"),
  ];

  const program = ts.createProgram(files, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
    moduleResolution: ts.ModuleResolutionKind.Node10,
    esModuleInterop: true,
    strict: true,
    baseUrl: path.resolve("."),
    paths: {
      "@/*": ["src/*"],
    },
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

  const qrcodeResolved = JSON.stringify(require.resolve("qrcode"));
  for (const name of [
    "play-store.js",
    "constants.js",
    "site-data.js",
    "qr.js",
    "support-search.js",
    "support-data.js",
  ]) {
    const filePath = path.join(tmpDir, name);
    const content = fs.readFileSync(filePath, "utf8");
    fs.writeFileSync(
      filePath,
      content
        .replace(/require\("@\/lib\/([^"]+)"\)/g, 'require("./$1")')
        .replace(/require\("qrcode"\)/g, `require(${qrcodeResolved})`),
      "utf8"
    );
  }

  return {
    constants: require(path.join(tmpDir, "constants.js")),
    playStore: require(path.join(tmpDir, "play-store.js")),
    siteData: require(path.join(tmpDir, "site-data.js")),
    qr: require(path.join(tmpDir, "qr.js")),
    supportSearch: require(path.join(tmpDir, "support-search.js")),
    supportData: require(path.join(tmpDir, "support-data.js")),
    cleanup: () => fs.rmSync(tmpDir, { recursive: true, force: true }),
  };
}

test("Google Play URL validator accepts official Merostay listing and rejects invalid/wrong URLs", () => {
  const { constants, playStore, cleanup } = loadCompiledLibModules();
  try {
    const valid = playStore.validateGooglePlayUrl(
      "https://play.google.com/store/apps/details?id=com.merostay.merostay"
    );
    assert.equal(valid.isValid, true);
    assert.equal(valid.packageId, "com.merostay.merostay");
    assert.equal(valid.href, constants.GOOGLE_PLAY_URL);

    assert.equal(playStore.validateGooglePlayUrl("").isValid, false);
    assert.equal(
      playStore.validateGooglePlayUrl("http://play.google.com/store/apps/details?id=com.merostay.merostay").isValid,
      false
    );
    assert.equal(
      playStore.validateGooglePlayUrl("https://evil.example/store/apps/details?id=com.merostay.merostay").isValid,
      false
    );
    assert.equal(
      playStore.validateGooglePlayUrl("https://play.google.com/store/apps/details?id=com.other.app").isValid,
      false
    );
    assert.equal(
      playStore.validateGooglePlayUrl("https://play.google.com/store/search?q=merostay").isValid,
      false
    );
  } finally {
    cleanup();
  }
});

test("Local QR SVG generator produces deterministic matrix tied to effective Play URL", () => {
  const { constants, qr, cleanup } = loadCompiledLibModules();
  try {
    const data = qr.generateQrSvgData(constants.GOOGLE_PLAY_URL, 4);
    assert.equal(data.encodedUrl, constants.GOOGLE_PLAY_URL);
    assert.ok(data.size > 30, "QR matrix including quiet zone should be valid size");
    assert.equal(data.viewBox, `0 0 ${data.size} ${data.size}`);
    assert.ok(data.path.startsWith("M"), "QR SVG path should contain draw commands");

    const other = qr.generateQrSvgData("https://play.google.com/store/apps/details?id=com.example.other", 4);
    assert.notEqual(data.path, other.path);
  } finally {
    cleanup();
  }
});

test("Audience example data includes >5 wrapping amenities and honest review/example wording", () => {
  const { siteData, cleanup } = loadCompiledLibModules();
  try {
    assert.ok(
      siteData.RENTER_EXAMPLE.amenities.length > 5,
      "Renter amenities sample must include more than five items to verify wrapping"
    );
    assert.match(siteData.AUDIENCE_CONTENT.renter.exampleTag, /example/i);
    assert.match(siteData.AUDIENCE_CONTENT.owner.exampleTag, /example/i);
    assert.match(siteData.RENTER_EXAMPLE.amenitiesHeading, /listed by the owner/i);
    assert.match(siteData.OWNER_EXAMPLE.mapPinNote, /confirm the pin/i);
    assert.match(siteData.OWNER_EXAMPLE.reviewNote, /not automatic/i);
    assert.equal(siteData.AUDIENCE_CONTENT.renter.tabs.length, 3);
    assert.equal(siteData.AUDIENCE_CONTENT.owner.tabs.length, 3);
    assert.equal(siteData.AUDIENCE_CONTENT.renter.steps.length, 3);
    assert.equal(siteData.AUDIENCE_CONTENT.owner.steps.length, 3);
  } finally {
    cleanup();
  }
});

test("Support local search matches all 16 natural customer queries, reordered words, plurals, and rejects noise", () => {
  const { supportSearch, supportData, cleanup } = loadCompiledLibModules();
  try {
    const faqs = supportData.SUPPORT_FAQ_INDEX;
    const expectedTop = [
      ["missing amenities", "missing-amenities"],
      ["amenities missing", "missing-amenities"],
      ["wrong location", "wrong-pin-amenity"],
      ["location wrong", "wrong-pin-amenity"],
      ["incorrect property location", "wrong-pin-amenity"],
      ["map location incorrect", "wrong-pin-amenity"],
      ["wrong map pin", "wrong-pin-amenity"],
      ["amenities not showing", "missing-amenities"],
      ["property details incorrect", "wrong-pin-amenity"],
      ["cannot upload property", "upload-photo-failed"],
      ["photo upload failed", "upload-photo-failed"],
      ["property pending approval", "pending-approval"],
      ["contact property owner", "contact-owner"],
      ["delete my account", "delete-account"],
      ["forgot password", "forgot-password"],
      ["login problem", "forgot-password"],
    ];

    for (const [query, expectedId] of expectedTop) {
      const hits = supportSearch.searchSupportFaqs(faqs, query);
      assert.ok(hits.length > 0, `Expected hits for "${query}"`);
      assert.equal(
        hits[0].item.id,
        expectedId,
        `Expected "${expectedId}" as #1 for "${query}", got "${hits[0].item.id}"`
      );
    }

    // Uppercase, punctuation, repeated spaces, singular/plural, word order
    assert.equal(
      supportSearch.searchSupportFaqs(faqs, "  AMENITY...   MISSING!! ")[0]?.item.id,
      "missing-amenities"
    );
    assert.equal(
      supportSearch.searchSupportFaqs(faqs, "PHOTOS   UPLOAD,  FAILED?")[0]?.item.id,
      "upload-photo-failed"
    );
    assert.equal(
      supportSearch.searchSupportFaqs(faqs, "owner   contact   chat")[0]?.item.id,
      "contact-owner"
    );
    assert.equal(
      supportSearch.searchSupportFaqs(faqs, "PROPERTIES PENDING REVIEW")[0]?.item.id,
      "pending-approval"
    );
    assert.equal(
      supportSearch.searchSupportFaqs(faqs, "pass word reset")[0]?.item.id,
      "forgot-password"
    );

    // Unrelated, empty, whitespace-only, stopword-only must return 0
    for (const bad of ["", "   \t\n  ", "?!...", "how do I", "weather in tokyo", "pizza delivery", "train ticket"]) {
      assert.deepEqual(
        supportSearch.searchSupportFaqs(faqs, bad),
        [],
        `Expected 0 results for "${bad}"`
      );
    }
  } finally {
    cleanup();
  }
});

test("Interactive property tabs keep all audience tabpanels mounted with hidden inactive state", () => {
  const homeSrc = fs.readFileSync(path.resolve("src/components/home/HomeExperience.tsx"), "utf8");
  const cssSrc = fs.readFileSync(path.resolve("src/app/globals.css"), "utf8");
  assert.match(homeSrc, /content\.tabs\.map\(\(tab,\s*idx\)\s*=>/);
  assert.match(homeSrc, /id=\{panelId\(tab\.id\)\}/);
  assert.match(homeSrc, /role="tabpanel"/);
  assert.match(homeSrc, /hidden=\{!isSelected\}/);
  assert.match(homeSrc, /tabIndex=\{isSelected \? 0 : -1\}/);
  assert.match(cssSrc, /\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/);
});

test("Mobile navbar conditionally unmounts closed menu and restores focus on Escape", () => {
  const navbarSrc = fs.readFileSync(path.resolve("src/components/layout/Navbar.tsx"), "utf8");
  assert.match(navbarSrc, /\{isMobileMenuOpen && \(/);
  assert.match(navbarSrc, /toggleButtonRef\.current\?\.focus\(\)/);
  assert.match(navbarSrc, /event\.key === "Escape"/);
  assert.doesNotMatch(navbarSrc, /role="list"/);
});

test("Active routes avoid stale claims, duplicate brand title suffixes, and hardcoded Android minimums", () => {
  const activeFiles = [
    "src/app/page.tsx",
    "src/app/download/page.tsx",
    "src/app/about/page.tsx",
    "src/app/support/page.tsx",
    "src/app/privacy/page.tsx",
    "src/app/terms/page.tsx",
    "src/app/delete-account/page.tsx",
    "src/components/home/HomeExperience.tsx",
    "src/components/home/HomeFaqs.tsx",
    "src/components/support/SupportCenter.tsx",
    "src/components/support/SupportCTA.tsx",
  ];

  for (const relPath of activeFiles) {
    const content = fs.readFileSync(path.resolve(relPath), "utf8");
    assert.doesNotMatch(content, /verified amenities/i, `Stale wording in ${relPath}`);
    assert.doesNotMatch(content, /Android 8\.0/i, `Hardcoded Android version in ${relPath}`);
    assert.doesNotMatch(content, /Static Discovery Layer/i, `Internal jargon in ${relPath}`);
    if (relPath.startsWith("src/app/") && relPath !== "src/app/page.tsx") {
      const metaMatch = content.match(/export const metadata[^=]*=\s*\{([\s\S]*?)\n\};/);
      if (metaMatch) {
        assert.doesNotMatch(
          metaMatch[1],
          /title:\s*"[^"]*Merostay[^"]*"/,
          `Child route ${relPath} metadata title should let root template append Merostay once`
        );
      }
    }
  }
});

test("Logo uses official house-and-pin icon and stale checkmark assets are gone", () => {
  const logoSrc = fs.readFileSync(path.resolve("src/components/branding/Logo.tsx"), "utf8");
  assert.match(logoSrc, /\/branding\/merostay-icon-128\.png/);
  assert.equal(fs.existsSync(path.resolve("public/branding/merostay-icon-128.png")), true);
  assert.equal(fs.existsSync(path.resolve("public/og-image.png")), true);
  assert.equal(fs.existsSync(path.resolve("src/app/favicon.ico")), true);
  assert.equal(fs.existsSync(path.resolve("src/app/apple-icon.png")), true);
  assert.equal(fs.existsSync(path.resolve("src/app/icon.png")), true);
  assert.equal(fs.existsSync(path.resolve("public/favicon.svg")), false);
  assert.equal(fs.existsSync(path.resolve("public/og-image.svg")), false);
});
