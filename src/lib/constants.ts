export const MEROSTAY_COLORS = {
  primary: "#4F46E5",
  primaryHover: "#4338CA",
  primaryLight: "#EEF2FF",
  darkNavy: "#0F172A",
  secondaryText: "#475569",
  mutedText: "#64748B",
  border: "#E2E8F0",
  background: "#FFFFFF",
  softBackground: "#F8FAFC",
  success: "#16A34A",
  warning: "#F59E0B",
  error: "#DC2626",
} as const;

export const MEROSTAY_TYPOGRAPHY = {
  fontFamily: {
    sans: ["Inter", "system-ui", "sans-serif"],
  },
  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  lineHeight: {
    tight: "1.1",
    snug: "1.375",
    normal: "1.5",
    relaxed: "1.625",
  },
} as const;

export const MEROSTAY_SPACING = {
  container: {
    maxWidth: "1200px",
    padding: {
      mobile: "1rem",
      tablet: "1.5rem",
      desktop: "2rem",
    },
  },
  section: {
    mobile: "3rem",
    tablet: "4rem",
    desktop: "5rem",
  },
} as const;

export const MEROSTAY_RADIUS = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.5rem",
  full: "9999px",
} as const;

export const MEROSTAY_SHADOWS = {
  sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
} as const;

export const MEROSTAY_BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://merostay-website.vercel.app"
).replace(/\/+$/, "");

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export const SUPPORT_EMAIL = "merostay.nepal@gmail.com" as const;

export const PRIVACY_POLICY_LAST_UPDATED = "December 6, 2026" as const;

export const TERMS_LAST_UPDATED = "December 6, 2026" as const;

export const FOOTER_LINKS = {
  navigation: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/support", label: "Support" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/delete-account", label: "Account Deletion" },
  ],
  download: [
    { href: "/download", label: "Get the App" },
  ],
} as const;

export const ACCOUNT_DELETION_PROCESS = {
  method: "android-app-and-web",
  steps: [
    "Open the Merostay Android app (or verify ownership directly on the web deletion form above).",
    "Go to Profile (or Owner Profile).",
    "Tap Privacy & Security.",
    "Select Delete Account.",
    "Verify your current password (or confirm if signed in with Phone OTP) and acknowledge permanent deletion.",
    "Tap Permanently Delete My Account to execute immediate erasure.",
  ],
  verificationNote:
    "Ownership verification via current password (or an active Phone OTP session in the mobile app) is required before account deletion is executed.",
  fallbackNote:
    "If you registered solely with Phone OTP and no longer have access to the Android app, email Merostay Support from your registered contact details for verified manual assistance.",
} as const;

export const GOOGLE_PLAY_URL = (
  process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ??
  "https://play.google.com/store/apps/details?id=com.merostay.merostay"
).trim();
