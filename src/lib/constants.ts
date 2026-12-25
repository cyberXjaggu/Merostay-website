export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://merostay-website.vercel.app"
).replace(/\/+$/, "");

export const ANDROID_PACKAGE_ID = "com.merostay.merostay" as const;

export const NAV_LINKS = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/support", label: "Support" },
] as const;

export const SUPPORT_EMAIL = "merostay.nepal@gmail.com" as const;

export const PRIVACY_POLICY_LAST_UPDATED = "December 6, 2026" as const;

export const TERMS_LAST_UPDATED = "December 6, 2026" as const;

export const FOOTER_LINKS = {
  explore: [
    { href: "/about", label: "About" },
    { href: "/download", label: "Download" },
    { href: "/support", label: "Support" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/delete-account", label: "Account deletion" },
  ],
} as const;

export const GOOGLE_PLAY_URL = (
  process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ??
  `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE_ID}`
).trim();
