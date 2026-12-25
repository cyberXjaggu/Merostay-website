"use client";

import { useState, useRef, useId } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Home,
  MapPin,
  Check,
  ArrowDown,
  ShieldCheck,
  Camera,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AUDIENCE_CONTENT,
  RENTER_EXAMPLE,
  OWNER_EXAMPLE,
  type AudienceMode,
} from "@/lib/site-data";
import { NepalRidge } from "@/components/home/NepalRidge";
import { GooglePlayTriangle } from "@/components/ui/GooglePlayButton";
import { QrInstallDialog } from "@/components/ui/QrInstallDialog";
import type { QrSvgData } from "@/lib/qr";

interface HomeExperienceProps {
  playStoreUrl: string | null;
  playStoreValid: boolean;
  qrData: QrSvgData | null;
}

export function HomeExperience({
  playStoreUrl,
  playStoreValid,
  qrData,
}: HomeExperienceProps) {
  const [audience, setAudience] = useState<AudienceMode>("renter");
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  const content = AUDIENCE_CONTENT[audience];

  const handleAudienceChange = (next: AudienceMode) => {
    if (next === audience) return;
    setAudience(next);
    setActiveTabIndex(0);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const lastIndex = content.tabs.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveTabIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const tabId = (id: string) => `${baseId}-tab-${audience}-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${audience}-${id}`;

  return (
    <>
      {/* First Screen / Hero */}
      <section
        className="hero-sky relative isolate overflow-hidden"
        aria-label="Explore Merostay"
      >
        <NepalRidge />

        <div className="container-merostay pt-5 pb-11 sm:pt-9 sm:pb-16 lg:pt-14 lg:pb-28">
          <div className="grid grid-cols-1 items-center gap-5 sm:gap-8 lg:grid-cols-[1.06fr_1fr] lg:gap-[5%]">
            {/* Left Copy & Controls */}
            <div className="text-center lg:text-left">
              {/* Audience Switch */}
              <div
                role="group"
                aria-label="Choose your goal"
                className="mx-auto lg:mx-0 inline-flex w-fit items-center gap-1 rounded-full border border-[#D4E1F5] bg-[#E5EDFB] p-1"
              >
                <button
                  type="button"
                  aria-pressed={audience === "renter"}
                  onClick={() => handleAudienceChange("renter")}
                  className={cn(
                    "inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-5 text-[13px] sm:text-sm font-semibold transition-all",
                    audience === "renter"
                      ? "bg-white text-primary border border-[#C7D7F2] shadow-[0_1px_6px_rgba(32,60,118,0.14)] font-bold"
                      : "border border-transparent text-[#3B4E6E] hover:text-primary"
                  )}
                >
                  <Search
                    className="h-4 w-4 shrink-0"
                    strokeWidth={audience === "renter" ? 2.4 : 1.9}
                    aria-hidden="true"
                  />
                  <span>Find a place</span>
                </button>
                <button
                  type="button"
                  aria-pressed={audience === "owner"}
                  onClick={() => handleAudienceChange("owner")}
                  className={cn(
                    "inline-flex min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3.5 sm:px-5 text-[13px] sm:text-sm font-semibold transition-all",
                    audience === "owner"
                      ? "bg-white text-primary border border-[#C7D7F2] shadow-[0_1px_6px_rgba(32,60,118,0.14)] font-bold"
                      : "border border-transparent text-[#3B4E6E] hover:text-primary"
                  )}
                >
                  <Home
                    className="h-4 w-4 shrink-0"
                    strokeWidth={audience === "owner" ? 2.4 : 1.9}
                    aria-hidden="true"
                  />
                  <span>List a property</span>
                </button>
              </div>

              {/* Headline & Lead */}
              <div aria-live="polite" aria-atomic="true">
                <h1 className="mx-auto lg:mx-0 mt-4 mb-2.5 sm:mt-6 sm:mb-4 max-w-[14ch] text-[clamp(34px,9.2vw,44px)] sm:text-[52px] lg:text-[clamp(56px,5.1vw,72px)] font-extrabold leading-[1.06] tracking-[-0.048em] text-dark-navy text-balance">
                  {content.headlineStart}{" "}
                  <span className="text-primary">{content.headlineAccent}</span>
                </h1>
                <p className="mx-auto lg:mx-0 max-w-[465px] text-[15px] sm:text-[17px] lg:text-[19px] leading-[1.52] sm:leading-[1.6] text-secondary-text text-pretty">
                  {content.supportingCopy}
                </p>
              </div>

              {/* Primary Store CTA + Secondary Action */}
              <div className="mt-4 sm:mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 lg:justify-start">
                {playStoreValid && playStoreUrl ? (
                  <a
                    href={playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] sm:min-h-[56px] items-center justify-center gap-2.5 sm:gap-3 rounded-xl bg-dark-navy px-4 sm:px-5 py-2 text-left text-white shadow-[0_8px_20px_-10px_rgba(16,31,63,0.45)] transition-colors hover:bg-[#19305D]"
                  >
                    <GooglePlayTriangle className="h-5 w-5 sm:h-7 sm:w-7" />
                    <span className="flex flex-col leading-[1.08]">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-200 mb-0.5">
                        Get it on
                      </span>
                      <span className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.025em] whitespace-nowrap">
                        Google Play
                      </span>
                    </span>
                  </a>
                ) : (
                  <Link
                    href="/download"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-border bg-white px-5 py-2 text-sm font-semibold text-dark-navy hover:bg-secondary transition-colors"
                  >
                    <GooglePlayTriangle className="h-5 w-5" />
                    <span>Android install info</span>
                  </Link>
                )}

                {playStoreValid && playStoreUrl && qrData && (
                  <QrInstallDialog playUrl={playStoreUrl} qrData={qrData} />
                )}

                <a
                  href="#how-it-works"
                  className="md:hidden inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  <span>How it works</span>
                  <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Interactive Example Card */}
            <section
              aria-label={content.ariaLabel}
              className="mx-auto w-full max-w-[490px] lg:max-w-none rounded-[22px] sm:rounded-[28px] border border-[#D6E4F7] bg-white p-2 sm:p-2.5 shadow-[0_22px_56px_-22px_rgba(20,45,102,0.26),0_3px_9px_rgba(25,57,109,0.04)]"
            >
              {/* Photo Container */}
              <div className="relative h-[180px] sm:h-[245px] lg:h-[296px] w-full overflow-hidden rounded-[16px] sm:rounded-[19px] bg-[#E8F0FC]">
                <Image
                  src={content.exampleImage.src}
                  alt={content.exampleImage.alt}
                  fill
                  priority
                  fetchPriority="high"
                  loading="eager"
                  sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1024px) 470px, 520px"
                  className="object-cover"
                  style={{ objectPosition: content.exampleImage.objectPosition }}
                />
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-dark-navy shadow-[0_2px_8px_rgba(16,31,63,0.14)] backdrop-blur-xs">
                  <span
                    className="h-2 w-2 rounded-full bg-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span>{content.exampleTag}</span>
                </div>
              </div>

              {/* Example Tabs */}
              <div
                role="tablist"
                aria-label={
                  audience === "renter"
                    ? "Example listing details"
                    : "Example owner steps"
                }
                className="mx-1.5 sm:mx-3 mt-1 flex items-center justify-between border-b border-border"
              >
                {content.tabs.map((tab, idx) => {
                  const isSelected = idx === activeTabIndex;
                  return (
                    <button
                      key={`${audience}-${tab.id}`}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={tabId(tab.id)}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls={panelId(tab.id)}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => setActiveTabIndex(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={cn(
                        "relative flex-1 min-h-[48px] px-1 text-[13px] sm:text-sm font-semibold transition-colors",
                        isSelected
                          ? "text-primary font-bold"
                          : "text-[#4D617B] hover:text-primary"
                      )}
                    >
                      <span>{tab.label}</span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-1 bottom-[-1px] h-[3px] rounded-t-full bg-primary"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* All tabpanels remain mounted with hidden on inactive ones so every tab's aria-controls resolves to a unique DOM node */}
              {content.tabs.map((tab, idx) => {
                const isSelected = idx === activeTabIndex;
                return (
                  <div
                    key={`${audience}-panel-${tab.id}`}
                    id={panelId(tab.id)}
                    role="tabpanel"
                    aria-labelledby={tabId(tab.id)}
                    hidden={!isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    className={cn(
                      "min-h-[152px] sm:min-h-[164px] flex-col justify-center gap-1.5 px-3.5 py-3.5 sm:px-4 sm:py-4 text-[14px] sm:text-[15px] text-secondary-text rounded-b-[16px]",
                      isSelected ? "flex" : "hidden"
                    )}
                  >
                    {audience === "renter" && tab.id === "overview" && (
                      <>
                        <h2 className="text-[19px] sm:text-[22px] font-bold leading-snug tracking-[-0.025em] text-dark-navy">
                          {RENTER_EXAMPLE.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[14px] sm:text-[15px]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin
                              className="h-4 w-4 text-primary shrink-0"
                              aria-hidden="true"
                            />
                            <span>{RENTER_EXAMPLE.neighbourhood}</span>
                          </span>
                          <span className="text-[#8FA2BA]" aria-hidden="true">
                            •
                          </span>
                          <span>{RENTER_EXAMPLE.propertyType}</span>
                        </div>
                        <p className="mt-0.5 flex flex-wrap items-baseline gap-1.5 text-sm">
                          <strong className="text-[20px] sm:text-[21px] font-extrabold tracking-[-0.02em] text-primary">
                            {RENTER_EXAMPLE.monthlyRent}
                          </strong>
                          <span className="text-secondary-text">
                            {RENTER_EXAMPLE.rentUnit}
                          </span>
                        </p>
                        <p className="text-xs font-medium text-muted-text">
                          {RENTER_EXAMPLE.note}
                        </p>
                      </>
                    )}

                    {audience === "renter" && tab.id === "amenities" && (
                      <>
                        <h2 className="text-[18px] sm:text-[20px] font-bold leading-snug tracking-[-0.02em] text-dark-navy">
                          {RENTER_EXAMPLE.amenitiesHeading}
                        </h2>
                        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] sm:text-[14px] text-dark-navy">
                          {RENTER_EXAMPLE.amenities.map((amenity) => (
                            <li
                              key={amenity}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Check
                                className="h-4 w-4 text-[#00725D] shrink-0"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>{amenity}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-1 text-xs font-medium text-muted-text">
                          {RENTER_EXAMPLE.amenitiesNote}
                        </p>
                      </>
                    )}

                    {audience === "renter" && tab.id === "chat" && (
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-muted-text">
                          <span>{RENTER_EXAMPLE.chatLabel}</span>
                          <span className="font-medium">{RENTER_EXAMPLE.chatNote}</span>
                        </div>
                        {RENTER_EXAMPLE.chat.map((msg) => (
                          <p
                            key={msg.id}
                            className={cn(
                              "max-w-[88%] px-3.5 py-2 text-[13.5px] sm:text-[14px] leading-snug",
                              msg.sender === "seeker"
                                ? "self-end rounded-[14px_14px_3px_14px] bg-primary text-white"
                                : "self-start rounded-[14px_14px_14px_3px] bg-[#EEF2F8] text-dark-navy"
                            )}
                          >
                            <span className="sr-only">
                              {msg.sender === "seeker" ? "Renter: " : "Owner: "}
                            </span>
                            {msg.text}
                          </p>
                        ))}
                      </div>
                    )}

                    {audience === "owner" && tab.id === "photos" && (
                      <>
                        <div className="flex items-center gap-2 text-dark-navy">
                          <Camera
                            className="h-5 w-5 text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <h2 className="text-[19px] sm:text-[21px] font-bold leading-snug tracking-[-0.02em]">
                            {OWNER_EXAMPLE.coverTitle}
                          </h2>
                        </div>
                        <p className="text-[14px] sm:text-[15px] leading-relaxed text-secondary-text">
                          {OWNER_EXAMPLE.coverTip}
                        </p>
                        <p className="mt-1 text-xs font-medium text-muted-text">
                          {OWNER_EXAMPLE.coverChecklist}
                        </p>
                      </>
                    )}

                    {audience === "owner" && tab.id === "details" && (
                      <>
                        <h2 className="text-[19px] sm:text-[22px] font-bold leading-snug tracking-[-0.025em] text-dark-navy">
                          {OWNER_EXAMPLE.title}
                        </h2>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[14px] sm:text-[15px]">
                          <span className="inline-flex items-center gap-1">
                            <MapPin
                              className="h-4 w-4 text-primary shrink-0"
                              aria-hidden="true"
                            />
                            <span>{OWNER_EXAMPLE.neighbourhood}</span>
                          </span>
                          <span className="text-[#8FA2BA]" aria-hidden="true">
                            •
                          </span>
                          <span>{OWNER_EXAMPLE.propertyType}</span>
                        </div>
                        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
                          <strong className="text-[20px] sm:text-[21px] font-extrabold tracking-[-0.02em] text-primary">
                            {OWNER_EXAMPLE.monthlyRent}
                          </strong>
                          <span className="text-secondary-text">
                            {OWNER_EXAMPLE.rentUnit}
                          </span>
                          <span className="text-xs font-medium text-muted-text">
                            · {OWNER_EXAMPLE.deposit}
                          </span>
                        </p>
                        <p className="text-xs text-secondary-text">
                          {OWNER_EXAMPLE.amenitiesSummary}
                        </p>
                        <p className="text-xs font-semibold text-dark-navy">
                          {OWNER_EXAMPLE.mapPinNote}
                        </p>
                      </>
                    )}

                    {audience === "owner" && tab.id === "review" && (
                      <>
                        <div className="flex items-center gap-2 text-dark-navy">
                          <ShieldCheck
                            className="h-5 w-5 text-primary shrink-0"
                            aria-hidden="true"
                          />
                          <h2 className="text-[19px] sm:text-[21px] font-bold leading-snug tracking-[-0.02em]">
                            {OWNER_EXAMPLE.reviewTitle}
                          </h2>
                        </div>
                        <ul className="mt-1 space-y-1 text-[13px] sm:text-[14px] text-dark-navy">
                          {OWNER_EXAMPLE.reviewItems.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check
                                className="h-4 w-4 text-[#00725D] shrink-0 mt-0.5"
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-1 text-xs leading-relaxed text-muted-text">
                          {OWNER_EXAMPLE.reviewNote}
                        </p>
                      </>
                    )}
                  </div>
                );
              })}
            </section>
          </div>
        </div>
      </section>

      {/* Audience-Specific Three Steps */}
      <section
        id="how-it-works"
        className="scroll-mt-24 bg-white py-11 sm:py-14 lg:py-16"
      >
        <div className="container-merostay">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
            <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
            <span>How it works</span>
          </div>
          <h2 className="mt-3 text-[30px] sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.04em] text-dark-navy text-balance">
            {content.stepsHeading}
          </h2>

          <ol className="mt-7 sm:mt-9 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 lg:gap-11">
            {content.steps.map((step) => (
              <li
                key={`${audience}-${step.number}`}
                className="relative border-t-2 border-[#DFE9FA] pt-4 sm:pt-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[2px] left-0 h-[2px] w-9 bg-primary"
                />
                <h3 className="text-[19px] sm:text-[21px] font-bold leading-snug tracking-[-0.02em] text-dark-navy">
                  <span className="mr-2.5 text-[15px] font-bold text-primary tabular-nums">
                    {step.number}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.62] text-secondary-text text-pretty">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
