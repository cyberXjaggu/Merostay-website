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

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

export const SUPPORT_EMAIL = "support@merostay.com" as const;

export const PRIVACY_POLICY_LAST_UPDATED = "September 17, 2026" as const;

export const TERMS_LAST_UPDATED = "September 17, 2026" as const;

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
  method: "android-app",
  steps: [
    "Open the Merostay Android app.",
    "Open Settings.",
    "Open Account.",
    "Select Delete Account.",
    "Complete the verification step shown by the app.",
    "Confirm account deletion.",
  ],
  verificationNote: "The app may require verification (such as an OTP sent to your registered email or phone number) before proceeding.",
  fallbackNote: "If you cannot access the account deletion option in the app, contact Merostay Support for assistance.",
} as const;

export const GOOGLE_PLAY_URL = "" as const;