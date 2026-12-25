import type { SearchableFaq } from "@/lib/support-search";

export const SUPPORT_FAQ_INDEX: readonly SearchableFaq[] = [
  {
    id: "signup",
    topicId: "account",
    topicTitle: "Account & Login",
    question: "How do I sign up or log in?",
    keywords: ["login problem", "sign in", "sign up", "auth", "cannot login", "account access"],
    bodyText:
      "Open the Merostay Android app and sign up or log in using your email and password. Check your internet connection and verify your registered email address if sign-in fails. Merostay Support will never ask you to share your password or verification codes.",
  },
  {
    id: "forgot-password",
    topicId: "account",
    topicTitle: "Account & Login",
    question: "I forgot my password or have a login problem.",
    keywords: ["forgot password", "reset password", "password reset link", "locked out", "login problem", "cannot sign in"],
    bodyText:
      "On the login screen inside the Merostay Android app, tap Forgot password, enter your registered account email, and tap Send Reset Link. Check your inbox and spam folder for the reset email. If you still cannot access your account, email Merostay Support from your registered email address without sending your password.",
  },
  {
    id: "update-profile",
    topicId: "account",
    topicTitle: "Account & Login",
    question: "How do I update my profile details?",
    keywords: ["edit profile", "name", "photo", "contact details", "update profile"],
    bodyText:
      "Open the Profile tab inside the Merostay Android app to update your display details and contact information.",
  },
  {
    id: "delete-account",
    topicId: "account",
    topicTitle: "Account & Login",
    question: "How do I delete my account?",
    keywords: ["delete my account", "remove account", "permanent deletion", "privacy security", "erase account"],
    bodyText:
      "You can delete your account inside the app under Profile, Privacy & Security, Delete Account, use the account deletion portal on this website, or email merostay.nepal@gmail.com from your registered contact details if you are locked out.",
  },
  {
    id: "contact-owner",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "How do I contact a property owner?",
    keywords: ["contact property owner", "message owner", "chat", "availability", "visit", "landlord"],
    bodyText:
      "Open the listing inside the Merostay Android app and use the in-app messaging option to ask about availability, monthly rent, deposit and visiting times. Messaging is not available on this website.",
  },
  {
    id: "submit-listing",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "How do I submit a property listing for review?",
    keywords: ["list property", "add property", "submit listing", "upload property", "owner flow", "map pin", "deposit"],
    bodyText:
      "In the Merostay Android app, use the owner flow to upload clear room photos, enter monthly rent, deposit and owner-supplied amenities, confirm the pin on the map, and submit your listing. Merostay may review listings for basic completeness; approval is not automatic.",
  },
  {
    id: "upload-photo-failed",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "I cannot upload a property or photo upload failed.",
    keywords: ["cannot upload property", "photo upload failed", "image upload error", "upload stuck", "draft", "publish failed"],
    bodyText:
      "Make sure your phone has a stable Wi-Fi or mobile data connection, enough free storage, and photo permission granted for Merostay. Complete all required fields (title, rent, room type, photos and confirmed map pin) before publishing. If an upload fails, retry from your saved draft with a stronger connection or fewer photos at a time.",
  },
  {
    id: "pending-approval",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "Why is my property pending approval?",
    keywords: ["property pending approval", "under review", "waiting approval", "not live", "listing status", "when approved"],
    bodyText:
      "Newly submitted properties remain in Pending status while reviewed for basic completeness before appearing to seekers. Automatic approval is not promised. You can check your listing status inside your owner dashboard in the Merostay Android app and update any missing details needed.",
  },
  {
    id: "wrong-pin-amenity",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "What if a map pin, location or property details look wrong?",
    keywords: [
      "wrong map pin",
      "wrong location",
      "incorrect property location",
      "map location incorrect",
      "property details incorrect",
      "inaccurate listing",
      "report listing",
    ],
    bodyText:
      "Open the property detail screen in the Merostay Android app, tap the top-right menu icon and select Report Listing to flag a wrong map pin, incorrect location or inaccurate property details. Owners can update the confirmed pin from the map picker when editing their listing. You can also email merostay.nepal@gmail.com with the listing title and neighbourhood.",
  },
  {
    id: "missing-amenities",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "Why are amenities missing or not showing on a listing?",
    keywords: ["missing amenities", "amenities missing", "amenities not showing", "wifi missing", "parking missing", "owner supplied amenities"],
    bodyText:
      "Amenities are selected and supplied directly by property owners. If an amenity is missing or not showing on a listing, message the owner in the app chat to confirm what is included before visiting. If listed details look inaccurate, tap the top-right menu on the property screen and choose Report Listing.",
  },
  {
    id: "who-provides",
    topicId: "property",
    topicTitle: "Listings & Owners",
    question: "Who provides property details and what do identity checks cover?",
    keywords: ["verified amenities", "owner supplied", "identity verification", "completeness review", "badges"],
    bodyText:
      "Photos, pricing, map pins and amenities are supplied by property owners. Merostay may check listings for basic completeness and allows owners to optionally submit identity verification details. Platform checks do not guarantee legal title, physical condition or ongoing compliance.",
  },
  {
    id: "slow-or-crash",
    topicId: "technical",
    topicTitle: "Technical Issues",
    question: "The app is running slowly or closing unexpectedly.",
    keywords: ["slow app", "app crash", "freezing", "clear cache", "update google play"],
    bodyText:
      "Update Merostay to the latest version on Google Play. You can also clear cached app data via Android Settings, Apps, Merostay, Storage, Clear Cache.",
  },
  {
    id: "location-results",
    topicId: "technical",
    topicTitle: "Technical Issues",
    question: "Search or nearby map results are not loading.",
    keywords: ["map not loading", "search not loading", "nearby results", "location permission", "gps"],
    bodyText:
      "Check that your phone has an active Wi-Fi or mobile data connection. Location permission is optional—you can still search by area or city text without granting it.",
  },
  {
    id: "report-bug",
    topicId: "technical",
    topicTitle: "Technical Issues",
    question: "How do I report a technical bug?",
    keywords: ["bug report", "app error", "technical issue", "screenshot", "android version"],
    bodyText:
      "Email merostay.nepal@gmail.com with your phone model, Android version, app version and a short description of what happened. Do not include your password or verification codes.",
  },
  {
    id: "compatibility",
    topicId: "general",
    topicTitle: "General Questions",
    question: "Will Merostay work on my phone?",
    keywords: ["android compatibility", "iphone", "ios", "device supported", "google play"],
    bodyText:
      "Merostay is available for Android via Google Play. Check your device on Google Play for exact compatibility. There is no iOS app announced at this time.",
  },
  {
    id: "free-browse",
    topicId: "general",
    topicTitle: "General Questions",
    question: "Is Merostay free to download and browse?",
    keywords: ["free", "cost", "pricing", "download fee"],
    bodyText:
      "Yes, downloading the Android app and exploring accommodation listings is free for seekers.",
  },
  {
    id: "website-scope",
    topicId: "general",
    topicTitle: "General Questions",
    question: "Can I book rooms or chat with owners on this website?",
    keywords: ["website scope", "book online", "web chat", "dashboard"],
    bodyText:
      "No. This website shares platform information, legal policies, support help and the account deletion portal. Searching live listings, submitting properties and messaging owners all take place in the Android app.",
  },
];
