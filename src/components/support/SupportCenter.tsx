"use client";

import { useState, useMemo, type ReactNode } from "react";
import Link from "next/link";
import {
  Search,
  User,
  Building,
  Wrench,
  HelpCircle,
  Mail,
  Copy,
  Check,
  CheckCircle2,
  ChevronDown,
  AlertCircle,
} from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { searchSupportFaqs } from "@/lib/support-search";
import { SUPPORT_FAQ_INDEX } from "@/lib/support-data";

const TOPIC_META = [
  {
    id: "account",
    icon: User,
    title: "Account & Login",
    description: "Sign-in, forgot password, profile updates and account deletion.",
  },
  {
    id: "property",
    icon: Building,
    title: "Listings & Owners",
    description: "Contacting owners, uploading listings, pending review, pins and amenities.",
  },
  {
    id: "technical",
    icon: Wrench,
    title: "Technical Issues",
    description: "App errors, map loading and Android compatibility.",
  },
  {
    id: "general",
    icon: HelpCircle,
    title: "General Questions",
    description: "Availability, cost and website scope.",
  },
] as const;

const FAQ_ANSWERS: Record<string, ReactNode> = {
  signup:
    "Open the Merostay Android app and sign up or log in using your email and password. Check your internet connection and verify your registered email address if sign-in fails. Merostay Support will never ask you to share your password or verification codes.",
  "forgot-password": (
    <>
      On the login screen inside the Merostay Android app, tap{" "}
      <strong className="text-dark-navy font-semibold">Forgot password?</strong>, enter your registered account email, and tap{" "}
      <strong className="text-dark-navy font-semibold">Send Reset Link</strong>. Check your inbox and spam folder for the email. If you still cannot sign in, email{" "}
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        {SUPPORT_EMAIL}
      </a>{" "}
      from your registered contact details (never share passwords or verification codes).
    </>
  ),
  "update-profile":
    "Open the Profile tab inside the Merostay Android app to update your display details and contact information.",
  "delete-account": (
    <>
      You can delete your account inside the app under{" "}
      <strong className="text-dark-navy font-semibold">
        Profile &rarr; Privacy &amp; Security &rarr; Delete Account
      </strong>
      , use the{" "}
      <Link
        href="/delete-account"
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        account deletion portal
      </Link>
      , or email{" "}
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        {SUPPORT_EMAIL}
      </a>{" "}
      from your registered contact details if you are locked out.
    </>
  ),
  "contact-owner":
    "Open the listing inside the Merostay Android app and use the in-app messaging option to ask about availability, monthly rent, deposit and visiting times. Messaging is not available on this website.",
  "submit-listing":
    "In the Merostay Android app, use the owner flow to upload clear room photos, enter monthly rent, deposit and owner-supplied amenities, confirm the pin on the map, and submit your listing. Merostay may review listings for basic completeness; approval is not automatic.",
  "upload-photo-failed":
    "Make sure your phone has a stable Wi-Fi or mobile data connection, enough free storage, and photo permission granted for Merostay. Complete all required fields (title, rent, room type, photos and confirmed map pin) before publishing. If an upload fails, retry from your saved draft with a stronger connection or fewer photos at a time.",
  "pending-approval":
    "Newly submitted properties remain in Pending status while reviewed for basic completeness before appearing to seekers. Automatic approval is not promised. You can check your listing status inside your owner dashboard in the Merostay Android app and update any missing details needed.",
  "wrong-pin-amenity": (
    <>
      Open the property detail screen in the Android app, tap the top-right menu icon and select{" "}
      <strong className="text-dark-navy font-semibold">Report Listing</strong> to flag a wrong map pin, incorrect location or inaccurate property details. Owners can update the confirmed pin from the map picker when editing their listing. You can also email{" "}
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        {SUPPORT_EMAIL}
      </a>{" "}
      with the listing title and neighbourhood so our team can review it.
    </>
  ),
  "missing-amenities": (
    <>
      Amenities are selected and supplied directly by property owners. If an amenity is missing or not showing on a listing, message the owner in the app chat to confirm what is included before visiting. If listed details look inaccurate, tap the top-right menu on the property screen and choose{" "}
      <strong className="text-dark-navy font-semibold">Report Listing</strong>.
    </>
  ),
  "who-provides": (
    <>
      Photos, pricing, map pins and amenities are supplied by property owners. Merostay may check listings for basic completeness and allows owners to optionally submit identity verification details. Platform checks do not guarantee legal title, physical condition or ongoing compliance. See our{" "}
      <Link
        href="/terms#owner-property-listings"
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        Terms &amp; Conditions
      </Link>
      .
    </>
  ),
  "slow-or-crash":
    "Update Merostay to the latest version on Google Play. You can also clear cached app data via Android Settings → Apps → Merostay → Storage → Clear Cache.",
  "location-results":
    "Check that your phone has an active Wi-Fi or mobile data connection. Location permission is optional—you can still search by area or city text without granting it.",
  "report-bug": (
    <>
      Email{" "}
      <a
        href={`mailto:${SUPPORT_EMAIL}`}
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        {SUPPORT_EMAIL}
      </a>{" "}
      with your phone model, Android version, app version and a short description of what happened. Do not include your password or verification codes.
    </>
  ),
  compatibility: (
    <>
      Merostay is available for Android via Google Play. Check your device on Google Play for exact compatibility. There is no iOS app announced at this time. Visit{" "}
      <Link
        href="/download"
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        Get the Android App
      </Link>{" "}
      for install help.
    </>
  ),
  "free-browse":
    "Yes, downloading the Android app and exploring accommodation listings is free for seekers.",
  "website-scope": (
    <>
      No. This website shares platform information, legal policies, support help and the{" "}
      <Link
        href="/delete-account"
        className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        account deletion portal
      </Link>
      . Searching live listings, submitting properties and messaging owners all take place in the Android app.
    </>
  ),
};

const suggestedQueries = [
  "missing amenities",
  "wrong map pin",
  "forgot password",
  "property pending approval",
  "delete my account",
];

const checklistItems = [
  "Your registered email address (never your password or codes)",
  "Device model and Android version",
  "Merostay app version",
  "Short description of the issue or listing title and area",
  "Screenshots if helpful (crop out private details)",
];

type CopyState = "idle" | "copied" | "error";

export function SupportCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("account");
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [openFaqId, setOpenFaqId] = useState<string | null>("signup");

  const trimmedQuery = searchQuery.trim();

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2500);
    } catch {
      setCopyState("error");
    }
  };

  const searchResults = useMemo(
    () => searchSupportFaqs(SUPPORT_FAQ_INDEX, trimmedQuery),
    [trimmedQuery]
  );

  const activeTopic =
    TOPIC_META.find((t) => t.id === selectedTopicId) ?? TOPIC_META[0];
  const activeTopicFaqs = SUPPORT_FAQ_INDEX.filter(
    (faq) => faq.topicId === activeTopic.id
  );

  const renderEmailCard = () => (
    <div className="rounded-2xl border border-[#D4E1F5] bg-primary-light/60 p-5 sm:p-6">
      <div className="flex items-start gap-3 mb-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base font-bold text-dark-navy">Email Support</h2>
          <p className="text-xs sm:text-sm text-secondary-text">
            We usually reply within 24–48 hours.
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-[#D4E1F5] bg-white p-3.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-text block mb-1">
          Support email
        </span>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="text-sm sm:text-[15px] font-bold text-primary hover:underline underline-offset-4 break-words max-w-full min-h-[44px] inline-flex items-center"
          >
            {SUPPORT_EMAIL}
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 text-xs font-semibold text-dark-navy hover:bg-muted transition-colors shrink-0"
            aria-label="Copy support email address"
          >
            {copyState === "copied" ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#00725D]" aria-hidden="true" />
                <span className="text-[#00725D]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-secondary-text" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "mt-2.5 text-xs leading-relaxed",
          copyState === "error" ? "text-[#9B1C1C] font-medium" : "text-muted-text"
        )}
      >
        {copyState === "copied"
          ? `Copied ${SUPPORT_EMAIL} to your clipboard.`
          : copyState === "error"
          ? `Automatic copy is unavailable in this browser. Select ${SUPPORT_EMAIL} above to copy it manually.`
          : "Never send your password or verification codes by email."}
      </p>
    </div>
  );

  return (
    <section className="bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-border">
      <div className="container-merostay">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
              <span>Support</span>
            </div>

            <h1 className="mt-3 text-[34px] sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.04em] text-dark-navy">
              We&rsquo;re here to help
            </h1>

            <p className="mt-3 max-w-xl text-base text-secondary-text leading-relaxed mb-6">
              Search in your own words across all topics or browse common questions about the Merostay Android app, listings, pins and account deletion.
            </p>

            {/* Mobile Contact Card */}
            <div className="lg:hidden mb-6">{renderEmailCard()}</div>

            {/* Search */}
            <div className="mb-6">
              <label
                htmlFor="support-search"
                className="block text-sm font-semibold text-dark-navy mb-2"
              >
                Search help answers
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-text"
                  aria-hidden="true"
                />
                <input
                  id="support-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && searchQuery) {
                      setSearchQuery("");
                    }
                  }}
                  placeholder="Try: amenities, map pin, password..."
                  className={cn(
                    "min-h-[48px] w-full rounded-xl border border-border bg-secondary/70 py-2.5 pl-10 text-[15px] text-dark-navy placeholder:text-[#5B6F87] focus:border-primary focus:bg-white transition-colors",
                    searchQuery ? "pr-16" : "pr-4"
                  )}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex min-h-[36px] items-center rounded-lg px-2.5 text-xs font-semibold text-primary hover:bg-primary-light"
                  >
                    Clear
                  </button>
                )}
              </div>
              <p className="mt-1.5 text-xs text-muted-text">
                Search runs locally in your browser. Queries are never sent to external services.
              </p>
            </div>

            {trimmedQuery ? (
              <div aria-live="polite" aria-atomic="false">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-dark-navy">
                    {searchResults.length === 0
                      ? "No matching answers"
                      : `${searchResults.length} matching ${
                          searchResults.length === 1 ? "answer" : "answers"
                        }`}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="min-h-[36px] text-xs font-semibold text-primary underline underline-offset-4"
                  >
                    Browse all topics
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="h-5 w-5 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-sm text-secondary-text leading-relaxed">
                        <p className="font-semibold text-dark-navy">
                          We couldn&rsquo;t find an answer for &ldquo;{trimmedQuery}&rdquo;.
                        </p>
                        <p className="mt-1.5">
                          Try one of these common topics, or email{" "}
                          <a
                            href={`mailto:${SUPPORT_EMAIL}`}
                            className="font-semibold text-primary underline underline-offset-4"
                          >
                            {SUPPORT_EMAIL}
                          </a>
                          .
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {suggestedQueries.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              onClick={() => setSearchQuery(suggestion)}
                              className="inline-flex min-h-[36px] items-center rounded-full border border-[#D4E1F5] bg-white px-3 text-xs font-semibold text-primary hover:bg-primary-light transition-colors"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {searchResults.map(({ item: faq }, idx) => {
                      const hasExplicitOpen = searchResults.some(
                        (r) => r.item.id === openFaqId
                      );
                      const isOpen =
                        openFaqId === faq.id || (idx === 0 && !hasExplicitOpen && openFaqId !== "__none__");
                      return (
                        <div
                          key={faq.id}
                          className="rounded-xl border border-border bg-white overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqId(isOpen ? "__none__" : faq.id)}
                            aria-expanded={isOpen}
                            className="flex min-h-[52px] w-full items-center justify-between gap-3 p-4 text-left hover:bg-secondary/50 transition-colors"
                          >
                            <span className="flex flex-col gap-0.5">
                              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                                {faq.topicTitle}
                              </span>
                              <span className="text-sm sm:text-[15px] font-semibold text-dark-navy">
                                {faq.question}
                              </span>
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-primary shrink-0 transition-transform duration-150",
                                isOpen && "rotate-180"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <div className="border-t border-border/70 px-4 pb-4 pt-3 text-sm leading-relaxed text-secondary-text">
                              {FAQ_ANSWERS[faq.id] ?? faq.bodyText}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <>
                <h2 className="text-base sm:text-lg font-bold text-dark-navy mb-3">
                  Browse by topic
                </h2>

                <div
                  role="group"
                  aria-label="Help topics"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6"
                >
                  {TOPIC_META.map((topic) => {
                    const Icon = topic.icon;
                    const isSelected = activeTopic.id === topic.id;
                    const firstFaqId =
                      SUPPORT_FAQ_INDEX.find((f) => f.topicId === topic.id)?.id ??
                      null;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedTopicId(topic.id);
                          setOpenFaqId(firstFaqId);
                        }}
                        className={cn(
                          "flex min-h-[72px] items-start gap-3 rounded-2xl border p-4 text-left transition-colors",
                          isSelected
                            ? "border-primary bg-primary-light/60 ring-1 ring-primary"
                            : "border-border bg-white hover:bg-secondary/60"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl mt-0.5",
                            isSelected
                              ? "bg-primary text-white"
                              : "bg-primary-light text-primary"
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="block text-sm font-bold text-dark-navy">
                            {topic.title}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-secondary-text">
                            {topic.description}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-border bg-secondary/50 p-4 sm:p-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-primary mb-3 pb-2.5 border-b border-border">
                    {activeTopic.title}
                  </h3>
                  <div className="space-y-2.5">
                    {activeTopicFaqs.map((faq) => {
                      const isOpen = openFaqId === faq.id;
                      return (
                        <div
                          key={faq.id}
                          className="rounded-xl border border-border bg-white overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                            aria-expanded={isOpen}
                            className="flex min-h-[52px] w-full items-center justify-between gap-3 p-4 text-left text-sm sm:text-[15px] font-semibold text-dark-navy hover:text-primary transition-colors"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-primary shrink-0 transition-transform duration-150",
                                isOpen && "rotate-180"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <div className="border-t border-border/70 px-4 pb-4 pt-3 text-sm leading-relaxed text-secondary-text">
                              {FAQ_ANSWERS[faq.id] ?? faq.bodyText}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24">
            <div className="hidden lg:block">{renderEmailCard()}</div>

            <div className="rounded-2xl border border-border bg-secondary/60 p-5 sm:p-6">
              <h2 className="text-base font-bold text-dark-navy mb-3">
                What to include in your email
              </h2>
              <ul className="space-y-2.5">
                {checklistItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-secondary-text leading-relaxed"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
