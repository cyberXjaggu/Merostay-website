"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Smartphone, Download, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { cn } from "@/lib/utils";

const showcaseScreens = [
  {
    id: "discover",
    tabLabel: "01 Search",
    title: "Browse & Search",
    caption: "Find rooms, flats, and hostels by location and category with dedicated filters.",
    screenTitle: "Discover Accommodation",
    screenSubtitle: "Filter by location & price",
    activeCategory: "all" as const,
    activeTab: "discover" as const,
    imageSrc: undefined,
  },
  {
    id: "details",
    tabLabel: "02 Details",
    title: "Property Information",
    caption: "Review stay characteristics, verified amenities, and direct accommodation details.",
    screenTitle: "Property Overview",
    screenSubtitle: "Verified stay information",
    activeCategory: "flats" as const,
    activeTab: "discover" as const,
    imageSrc: undefined,
  },
  {
    id: "profile",
    tabLabel: "03 Saved",
    title: "Saved & Account",
    caption: "Bookmark prospective stays and manage account preferences securely.",
    screenTitle: "Saved Places",
    screenSubtitle: "Keep track of your favorites",
    activeCategory: "rooms" as const,
    activeTab: "saved" as const,
    imageSrc: undefined,
  },
];

export function AppShowcase() {
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const currentMobileScreen = showcaseScreens[activeMobileIndex];

  return (
    <section className="section-merostay bg-slate-900 text-white overflow-hidden" id="app-showcase">
      <div className="container-merostay">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 mb-3 sm:mb-4 border border-indigo-500/20">
            <Smartphone className="h-3.5 w-3.5" />
            <span>MEROSTAY ANDROID EXPERIENCE</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-3 sm:mb-4">
            Merostay in your pocket.
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed max-w-xl mx-auto">
            The full accommodation discovery experience lives inside our dedicated Android mobile application.
          </p>
        </div>

        {/* Mobile View: Single Prominent Phone with Interactive Switcher (Touch friendly) */}
        <div className="md:hidden flex flex-col items-center mb-10">
          {/* Interactive Screen Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-800/90 rounded-xl border border-slate-700/80 mb-6 max-w-full overflow-x-auto">
            {showcaseScreens.map((screen, idx) => {
              const isActive = activeMobileIndex === idx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveMobileIndex(idx)}
                  className={cn(
                    "min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all select-none whitespace-nowrap",
                    isActive
                      ? "bg-primary text-white shadow-xs"
                      : "text-slate-400 hover:text-white"
                  )}
                  aria-pressed={isActive}
                >
                  {screen.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Prominent Phone Mockup */}
          <div className="w-full flex justify-center mb-5">
            <DeviceFrame
              variant="showcase"
              imageSrc={currentMobileScreen.imageSrc}
              imageAlt={`Merostay ${currentMobileScreen.title} Screen`}
              screenTitle={currentMobileScreen.screenTitle}
              screenSubtitle={currentMobileScreen.screenSubtitle}
              activeCategory={currentMobileScreen.activeCategory}
              activeTab={currentMobileScreen.activeTab}
              className="shadow-2xl shadow-indigo-950/60 w-full max-w-[280px]"
            />
          </div>

          {/* Active Screen Caption with Prev/Next Controls */}
          <div className="text-center max-w-xs px-2">
            <h3 className="font-bold text-base text-white mb-1 flex items-center justify-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-indigo-400 shrink-0" />
              <span>{currentMobileScreen.title}</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {currentMobileScreen.caption}
            </p>

            {/* Previous / Next buttons for one-handed thumb navigation */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveMobileIndex((prev) =>
                    prev === 0 ? showcaseScreens.length - 1 : prev - 1
                  )
                }
                className="inline-flex items-center justify-center h-10 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 active:scale-95 transition-all"
                aria-label="Previous screen"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                <span>Prev</span>
              </button>
              <span className="text-xs text-slate-500 font-medium">
                {activeMobileIndex + 1} of {showcaseScreens.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveMobileIndex((prev) =>
                    prev === showcaseScreens.length - 1 ? 0 : prev + 1
                  )
                }
                className="inline-flex items-center justify-center h-10 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 active:scale-95 transition-all"
                aria-label="Next screen"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop View: 3-Device Side-by-Side Showcase */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-end mb-16">
          {showcaseScreens.map((screen, idx) => (
            <div
              key={screen.id}
              className={cn("flex flex-col items-center", idx === 1 && "md:-translate-y-4")}
            >
              {/* Realistic Device Frame */}
              <div className="w-full flex justify-center mb-6">
                <DeviceFrame
                  variant="showcase"
                  imageSrc={screen.imageSrc}
                  imageAlt={`Merostay ${screen.title} Screen`}
                  screenTitle={screen.screenTitle}
                  screenSubtitle={screen.screenSubtitle}
                  activeCategory={screen.activeCategory}
                  activeTab={screen.activeTab}
                  className="shadow-2xl shadow-indigo-950/50"
                />
              </div>

              {/* Caption */}
              <div className="text-center max-w-xs">
                <h3 className="font-bold text-base text-white mb-1.5 flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-indigo-400" />
                  <span>{screen.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {screen.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-6 border-t border-slate-800">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <Link href="/download" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-7">
                <Download className="h-5 w-5" aria-hidden="true" />
                <span>Get the Android App</span>
              </Button>
            </Link>
            <span className="text-xs text-slate-400">
              Compatible with modern Android devices
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}