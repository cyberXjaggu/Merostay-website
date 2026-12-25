"use client";

import { ReactNode, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Shield, FileQuestion } from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";

interface LegalSection {
  id: string;
  title: string;
}

interface LegalLayoutProps {
  title: string;
  description: string;
  lastUpdated?: string;
  badgeText?: string;
  sections: LegalSection[];
  calloutType?: "privacy" | "terms";
  children: ReactNode;
}

export function LegalLayout({
  title,
  description,
  lastUpdated,
  badgeText = "LEGAL",
  sections,
  calloutType = "privacy",
  children,
}: LegalLayoutProps) {
  const [activeSection, setActiveSection] = useState<string>(sections[0]?.id || "");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <div className="bg-white">
      {/* Container with mobile-friendly vertical padding */}
      <div className="container-merostay py-6 sm:py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Sidebar: Sticky Numbered List 1 to N (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-4 sm:p-5">
              <nav className="space-y-1" aria-label="Document table of contents">
                {sections.map((section, index) => {
                  const isActive = activeSection === section.id;
                  const stepNumber = index + 1;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 text-xs rounded-xl transition-all",
                        isActive
                          ? "bg-white text-primary shadow-xs font-bold border border-slate-200/80"
                          : "text-secondary-text hover:text-dark-navy hover:bg-slate-100/80 font-medium"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors",
                          isActive
                            ? "bg-primary text-white"
                            : "bg-slate-200/80 text-slate-600"
                        )}
                      >
                        {stepNumber}
                      </span>
                      <span className="truncate">{section.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Mobile Quick Jumper with large touch targets */}
          <div className="lg:hidden col-span-1 rounded-2xl bg-slate-50 p-4 border border-slate-200/90 mb-2">
            <label htmlFor="mobile-toc-select" className="block text-xs font-bold text-dark-navy mb-2">
              Jump to Section:
            </label>
            <div className="relative">
              <select
                id="mobile-toc-select"
                className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs sm:text-sm font-medium text-dark-navy focus:outline-none focus:ring-2 focus:ring-primary shadow-xs"
                onChange={(e) => {
                  const target = document.getElementById(e.target.value);
                  if (target) {
                    const offset = 80;
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = target.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                }}
                value={activeSection}
              >
                {sections.map((sec, idx) => (
                  <option key={sec.id} value={sec.id}>
                    {idx + 1}. {sec.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Right Column: Title, Callout Card, & Verbatim Content */}
          <div className="lg:col-span-8 flex flex-col max-w-prose lg:max-w-none">
            {/* Header Area */}
            <div className="mb-6 pb-5 sm:pb-6 border-b border-slate-100">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 mb-3 border border-slate-200/80">
                <span>{badgeText}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-2">
                {title}
              </h1>
              {lastUpdated && (
                <p className="text-xs text-muted-text font-medium mb-3">
                  Last updated: {lastUpdated}
                </p>
              )}
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                {description}
              </p>
            </div>

            {/* Highlight Callout Card */}
            <div className="mb-8 rounded-2xl border border-[#D4E1F5] bg-primary-light/60 p-4 sm:p-5 flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary border border-[#D4E1F5]">
                {calloutType === "privacy" ? (
                  <Shield className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <FileQuestion className="h-5 w-5" aria-hidden="true" />
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-dark-navy mb-1">
                  {calloutType === "privacy"
                    ? "Your privacy matters to us."
                    : "Have questions?"}
                </p>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                  If you have any questions about this{" "}
                  {calloutType === "privacy" ? "Privacy Policy" : "Terms & Conditions"}, please
                  contact us at{" "}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="inline-block max-w-full font-semibold text-primary underline underline-offset-4 hover:text-primary-hover break-words"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Verbatim Content Sections - Comfortable typography on mobile */}
            <div className="space-y-8 sm:space-y-10 text-secondary-text text-sm sm:text-base leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
