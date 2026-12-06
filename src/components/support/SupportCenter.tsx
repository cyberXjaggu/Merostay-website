"use client";

import { useState } from "react";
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
} from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { cn } from "@/lib/utils";

const helpTopics = [
  {
    id: "account",
    icon: User,
    title: "Account & Login",
    description: "Login, signup, verification and account issues.",
    faqs: [
      {
        q: "How do I sign up or log in?",
        a: "You can authenticate using your phone number or email address directly within the Merostay Android app.",
      },
      {
        q: "How do I update my profile details?",
        a: "Navigate to the Profile tab in the Android app, tap on Edit Profile, and update your name, photo, or contact information.",
      },
      {
        q: "How do I delete my account?",
        a: `You can delete your account directly inside the app under Profile → Privacy & Security → Delete Account, use the verified web portal at /delete-account, or email ${SUPPORT_EMAIL} from your registered contact details.`,
      },
    ],
  },
  {
    id: "property",
    icon: Building,
    title: "Property Information",
    description: "Listing details, availability and reporting issues.",
    faqs: [
      {
        q: "How do I distinguish between Rooms, Flats, and Hostels?",
        a: "Use the top category tabs in the app to switch between individual private rooms, multi-room flats/apartments, and student/working hostels.",
      },
      {
        q: "Can I contact property owners directly?",
        a: "Yes, verified listings provide direct contact options and accommodation details so you can reach out transparently.",
      },
      {
        q: "What should I do if a listing has inaccurate details?",
        a: "Use the in-app report flag on the property card or email our support team with the listing address so we can investigate immediately.",
      },
    ],
  },
  {
    id: "technical",
    icon: Wrench,
    title: "Technical Issues",
    description: "App crashes, errors and troubleshooting.",
    faqs: [
      {
        q: "The app is running slowly or crashing on my Android phone.",
        a: "Ensure you have updated to the latest version on Google Play. You can also clear cached data via Android Settings → Apps → Merostay → Storage → Clear Cache.",
      },
      {
        q: "Search or location results are not loading.",
        a: "Verify that your phone has an active internet connection (Wi-Fi or 4G/5G) and that approximate location permission is granted if searching nearby.",
      },
      {
        q: "I discovered a technical bug in the app.",
        a: `Email us at ${SUPPORT_EMAIL} with your phone model, Android version, and a screenshot or short description of the issue.`,
      },
    ],
  },
  {
    id: "general",
    icon: HelpCircle,
    title: "General Queries",
    description: "Payments, features and other questions.",
    faqs: [
      {
        q: "Is Merostay free to download and browse?",
        a: "Yes, searching and discovering accommodation on the Merostay Android app is free for seekers.",
      },
      {
        q: "Does the Merostay website support direct booking or user dashboards?",
        a: "No, the Merostay website provides public product information, legal documents, support details, and verified web account deletion (/delete-account). Property discovery, listings, and chat live in the Android app.",
      },
      {
        q: "Which regions and cities does Merostay cover?",
        a: "Merostay focuses on major student and commercial hubs across Nepal, including Butwal, Kathmandu, Pokhara, and surrounding areas.",
      },
    ],
  },
];

const checklistItems = [
  "Your registered email or phone number",
  "Device model and Android version",
  "App version",
  "Detailed description of the issue",
  "Screenshots (if available)",
];

export function SupportCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("account");
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredTopics = helpTopics.filter(
    (t) =>
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.faqs.some(
        (f) =>
          f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          f.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const activeTopic =
    filteredTopics.find((t) => t.id === selectedTopicId) || filteredTopics[0] || helpTopics[0];

  return (
    <section className="bg-white pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pb-20 border-b border-slate-100">
      <div className="container-merostay">
        {/* Support Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Column */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Eyebrow */}
            <div className="mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                SUPPORT
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-dark-navy leading-[1.15] mb-2 sm:mb-3">
              We&apos;re Here to Help
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-secondary-text leading-relaxed mb-6 max-w-xl">
              Need help with Merostay? Find answers to common questions or contact our support team directly.
            </p>

            {/* Mobile Prominent Contact Card (visible on mobile for fast access) */}
            <div className="lg:hidden rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-5 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-dark-navy">Direct Email Support</h3>
                  <p className="text-xs text-secondary-text">We respond within 24–48 hours.</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-indigo-100 bg-white p-3 shadow-2xs">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm font-bold text-primary hover:underline truncate min-h-[44px] flex items-center"
                >
                  {SUPPORT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 active:bg-slate-200 text-xs font-semibold text-dark-navy transition-colors shrink-0"
                  aria-label="Copy support email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Help Topics Search Bar */}
            <div className="relative mb-6 sm:mb-8">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for help topics..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 pl-11 text-sm text-dark-navy placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-3 min-h-[32px] px-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Popular Help Topics Title */}
            <h2 className="text-base sm:text-lg font-bold text-dark-navy mb-3">
              Popular Help Topics
            </h2>

            {/* 2x2 Grid of Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 sm:mb-8">
              {filteredTopics.map((topic) => {
                const Icon = topic.icon;
                const isSelected = activeTopic.id === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setSelectedTopicId(topic.id);
                      setOpenFaqIndex(0);
                    }}
                    className={cn(
                      "flex items-start gap-3 rounded-2xl border p-3.5 sm:p-4 text-left transition-all min-h-[48px] active:scale-[0.99]",
                      isSelected
                        ? "border-primary bg-indigo-50/40 shadow-xs ring-1 ring-primary"
                        : "border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors mt-0.5",
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-indigo-50 text-primary border border-indigo-100/60"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-dark-navy mb-0.5">{topic.title}</h3>
                      <p className="text-xs text-secondary-text leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Topic FAQ List */}
            {activeTopic && (
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-3 pb-2.5 border-b border-slate-200/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {activeTopic.title} FAQs
                  </span>
                </div>

                <div className="space-y-2.5">
                  {activeTopic.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200/80 bg-white overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-3 p-3.5 sm:p-4 min-h-[48px] text-left font-semibold text-xs sm:text-sm text-dark-navy hover:text-primary transition-colors active:bg-slate-50"
                          aria-expanded={isOpen}
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200",
                              isOpen && "rotate-180 text-primary"
                            )}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-3.5 sm:px-4 pb-4 pt-1 text-xs sm:text-sm text-secondary-text leading-relaxed border-t border-slate-100">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Desktop Contact Card & Checklist */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Desktop Contact Support Card */}
            <div className="hidden lg:block rounded-3xl border border-indigo-100 bg-indigo-50/30 p-7 shadow-xs">
              <div className="flex items-start gap-3.5 mb-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dark-navy">Contact Support</h3>
                  <p className="text-xs text-secondary-text leading-relaxed">
                    Still need help? Reach out directly.
                  </p>
                </div>
              </div>

              {/* Email callout */}
              <div className="rounded-xl border border-indigo-100 bg-white p-4 shadow-2xs mb-4">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                  Support Email
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-base font-bold text-primary hover:underline truncate"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 px-2.5 py-1 text-xs font-medium text-dark-navy transition-colors shrink-0"
                    title="Copy email"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <p className="text-xs text-secondary-text leading-relaxed">
                We usually respond within 24–48 hours.
              </p>
            </div>

            {/* Before contacting, please include Checklist Card */}
            <div className="rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-slate-50/60 p-5 sm:p-7">
              <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-3">
                Before contacting, please include:
              </h3>
              <ul className="space-y-2">
                {checklistItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary-text leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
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
