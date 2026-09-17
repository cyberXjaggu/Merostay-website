"use client";

import { useState } from "react";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";

const screens = [
  {
    id: "discover",
    tabLabel: "01 Search",
    title: "01. Search & Filters",
    caption: "Easily switch categories and filter by location, budget, and stay preferences.",
    imageSrc: undefined,
    screenTitle: "Discover Stays",
    screenSubtitle: "Rooms, Flats & Hostels",
    activeCategory: "all" as const,
    activeTab: "discover" as const,
  },
  {
    id: "details",
    tabLabel: "02 Details",
    title: "02. Property Information",
    caption: "Examine clear photos, verified amenities, and transparent accommodation descriptions.",
    imageSrc: undefined,
    screenTitle: "Property Overview",
    screenSubtitle: "Verified stay details",
    activeCategory: "flats" as const,
    activeTab: "discover" as const,
  },
  {
    id: "profile",
    tabLabel: "03 Saved",
    title: "03. Saved & Account Control",
    caption: "Bookmark favorite accommodations and manage account preferences securely.",
    imageSrc: undefined,
    screenTitle: "Saved Places",
    screenSubtitle: "Access your bookmarks",
    activeCategory: "rooms" as const,
    activeTab: "saved" as const,
  },
];

export function AppPreview() {
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);
  const currentMobileScreen = screens[activeMobileIdx];

  return (
    <section className="section-merostay bg-slate-900 text-white" id="app-preview">
      <div className="container-merostay">
        <header className="max-w-2xl mx-auto text-center mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-400 mb-3 border border-indigo-500/20">
            <span>APP PREVIEW</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-3">
            A glimpse inside the app
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Here is what awaits you when you download and open the Merostay Android application.
          </p>
        </header>

        {/* Mobile View: Prominent Single Phone + Touch Tabs */}
        <div className="md:hidden flex flex-col items-center">
          {/* Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-800/90 rounded-xl border border-slate-700/80 mb-5">
            {screens.map((screen, idx) => {
              const isActive = activeMobileIdx === idx;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveMobileIdx(idx)}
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

          {/* Prominent Phone */}
          <div className="w-full flex justify-center mb-4">
            <DeviceFrame
              variant="showcase"
              imageSrc={currentMobileScreen.imageSrc}
              imageAlt={currentMobileScreen.title}
              screenTitle={currentMobileScreen.screenTitle}
              screenSubtitle={currentMobileScreen.screenSubtitle}
              activeCategory={currentMobileScreen.activeCategory}
              activeTab={currentMobileScreen.activeTab}
              className="shadow-2xl shadow-indigo-950/60 w-full max-w-[280px]"
            />
          </div>

          {/* Caption & Controls */}
          <div className="text-center max-w-xs px-2">
            <h3 className="font-bold text-base text-white mb-1">{currentMobileScreen.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {currentMobileScreen.caption}
            </p>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveMobileIdx((prev) =>
                    prev === 0 ? screens.length - 1 : prev - 1
                  )
                }
                className="inline-flex items-center justify-center h-10 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 active:scale-95 transition-all"
                aria-label="Previous screen"
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                <span>Prev</span>
              </button>
              <span className="text-xs text-slate-500 font-medium">
                {activeMobileIdx + 1} of {screens.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveMobileIdx((prev) =>
                    prev === screens.length - 1 ? 0 : prev + 1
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

        {/* Desktop View: 3-column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-end">
          {screens.map((screen) => (
            <div key={screen.id} className="flex flex-col items-center">
              <div className="w-full flex justify-center mb-6">
                <DeviceFrame
                  variant="showcase"
                  imageSrc={screen.imageSrc}
                  imageAlt={screen.title}
                  screenTitle={screen.screenTitle}
                  screenSubtitle={screen.screenSubtitle}
                  activeCategory={screen.activeCategory}
                  activeTab={screen.activeTab}
                  className="shadow-2xl shadow-indigo-950/60"
                />
              </div>
              <div className="text-center max-w-xs">
                <h3 className="font-bold text-base text-white mb-1.5">{screen.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {screen.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}