"use client";

import { LayoutDashboard, User, Search, AlertTriangle, ChevronDown, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const topics = [
  {
    id: "getting-started",
    icon: LayoutDashboard,
    badge: "Basics",
    title: "Getting Started with Merostay",
    description: "Learn how to get started with the Merostay Android app and explore available accommodation categories.",
    details: [
      "Download the official Merostay app for your Android device from the Google Play Store.",
      "Launch the app and choose between Rooms, Flats, or Hostels from the top category selector.",
      "Apply neighborhood and price filters to view accommodations that fit your criteria.",
      "Save individual listings to your profile for quick reference during your search.",
    ],
  },
  {
    id: "account-help",
    icon: User,
    badge: "Account",
    title: "Account Access & Verification",
    description: "Assistance with account authentication, sign-in issues, and security verification.",
    details: [
      "Authenticate with your verified email address or phone number when logging in.",
      "If you experience access issues, use the built-in account recovery flow in the mobile app.",
      "To initiate permanent deletion inside the app, navigate to Profile → Privacy & Security → Delete Account.",
      "You can also request immediate deletion without reinstalling the app at our /delete-account web portal.",
    ],
  },
  {
    id: "accommodation-discovery",
    icon: Search,
    badge: "Discovery",
    title: "Finding Rooms, Flats & Hostels",
    description: "Tips on utilizing search, filters, and location features to discover suitable accommodation.",
    details: [
      "Grant optional foreground location permissions to see nearby accommodations on the map.",
      "Use the search bar to query specific cities, suburbs, or landmarks.",
      "Filter by accommodation type to distinguish between private rooms, full flats, or managed hostels.",
      "Inspect detailed property cards to review published amenities, rates, and stay parameters.",
    ],
  },
  {
    id: "app-issues",
    icon: AlertTriangle,
    badge: "Troubleshooting",
    title: "App Troubleshooting & Device Support",
    description: "Diagnostic steps for unexpected behavior, crashes, or update questions on Android.",
    details: [
      "Ensure you are running the latest version of Merostay from Google Play.",
      "Restart the app and verify your device has an active internet connection.",
      "Clear temporary app cache: Android Settings → Apps → Merostay → Storage → Clear Cache.",
      "When emailing support about a technical bug, please specify your device model and Android version.",
    ],
  },
] as const;

export function HelpTopics() {
  const [openId, setOpenId] = useState<string | null>("getting-started");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section-merostay bg-slate-50 border-t border-slate-200/80" id="help-topics">
      <div className="container-merostay">
        <header className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary mb-3 border border-indigo-100">
            <span>KNOWLEDGE BASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-navy mb-4">
            Common Help Topics
          </h2>
          <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
            Find immediate answers and troubleshooting guidance for using the Merostay platform.
          </p>
        </header>

        <div className="max-w-4xl space-y-4">
          {topics.map((topic) => {
            const isOpen = openId === topic.id;
            const Icon = topic.icon;
            return (
              <div
                key={topic.id}
                className={cn(
                  "bg-white border rounded-2xl overflow-hidden transition-all duration-200",
                  isOpen
                    ? "border-primary/40 shadow-sm"
                    : "border-slate-200/90 hover:border-slate-300"
                )}
              >
                <button
                  type="button"
                  onClick={() => toggle(topic.id)}
                  className="w-full flex items-center justify-between gap-4 p-6 sm:p-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                  aria-expanded={isOpen}
                  aria-controls={`${topic.id}-content`}
                >
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div
                      className={cn(
                        "h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                        isOpen ? "bg-primary text-white" : "bg-indigo-50 text-primary"
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-base sm:text-lg text-dark-navy">
                          {topic.title}
                        </h3>
                        <span className="hidden sm:inline-block text-[10px] font-semibold text-secondary-text bg-slate-100 px-2 py-0.5 rounded-md">
                          {topic.badge}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-text leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 ml-2">
                    <div
                      className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center bg-slate-100 text-secondary-text transition-transform duration-200",
                        isOpen && "rotate-180 bg-primary/10 text-primary"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`${topic.id}-content`}
                    role="region"
                    aria-labelledby={topic.id}
                    className="px-6 pb-6 sm:px-7 sm:pb-7 pt-2 border-t border-slate-100"
                  >
                    <ul className="space-y-3" role="list">
                      {topic.details.map((detail, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-secondary-text leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}