"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Smartphone, Download, CheckCircle2 } from "lucide-react";
import { DeviceFrame } from "@/components/ui/DeviceFrame";

const showcaseScreens = [
  {
    id: "discover",
    title: "Browse & Search",
    caption: "Find rooms, flats, and hostels by location and category with dedicated filters.",
    screenTitle: "Discover Accommodation",
    screenSubtitle: "Filter by location & price",
    activeCategory: "all" as const,
    activeTab: "discover" as const,
    // Set to "/app-screenshots/discover.png" once real screenshot is dropped into public/app-screenshots/
    imageSrc: undefined,
  },
  {
    id: "details",
    title: "Property Information",
    caption: "Review stay characteristics, verified amenities, and direct accommodation details.",
    screenTitle: "Property Overview",
    screenSubtitle: "Verified stay information",
    activeCategory: "flats" as const,
    activeTab: "discover" as const,
    // Set to "/app-screenshots/details.png" once real screenshot is dropped into public/app-screenshots/
    imageSrc: undefined,
  },
  {
    id: "profile",
    title: "Saved & Account",
    caption: "Bookmark prospective stays and manage account preferences securely.",
    screenTitle: "Saved Places",
    screenSubtitle: "Keep track of your favorites",
    activeCategory: "rooms" as const,
    activeTab: "saved" as const,
    // Set to "/app-screenshots/profile.png" once real screenshot is dropped into public/app-screenshots/
    imageSrc: undefined,
  },
];

export function AppShowcase() {
  return (
    <section className="section-merostay bg-slate-900 text-white overflow-hidden" id="app-showcase">
      <div className="container-merostay">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 mb-4 border border-indigo-500/20">
            <Smartphone className="h-3.5 w-3.5" />
            <span>MEROSTAY ANDROID EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
            Merostay in your pocket.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            The full accommodation discovery experience lives inside our dedicated Android mobile application.
          </p>
        </div>

        {/* Multi-Device Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-end mb-16">
          {showcaseScreens.map((screen, idx) => (
            <div
              key={screen.id}
              className={`flex flex-col items-center ${
                idx === 1 ? "md:-translate-y-4" : ""
              }`}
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
          <div className="inline-flex flex-col sm:flex-row items-center gap-4">
            <Link href="/download">
              <Button size="lg" className="gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8">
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