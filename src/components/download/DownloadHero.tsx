"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, ArrowRight, Smartphone, ShieldCheck, CheckCircle2 } from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/constants";
import { DeviceFrame } from "@/components/ui/DeviceFrame";

export function DownloadHero() {
  const hasPlayUrl = typeof GOOGLE_PLAY_URL === "string" && (GOOGLE_PLAY_URL as string).trim().length > 0;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white pt-6 pb-12 sm:pt-12 sm:pb-20 border-b border-border/80">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-40 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-indigo-50/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-merostay">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Information & Google Play Action */}
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary mb-3 sm:mb-4 border border-indigo-100">
              <Smartphone className="h-3.5 w-3.5" />
              <span>OFFICIAL ANDROID APP</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-dark-navy leading-[1.15] mb-3 sm:mb-5">
              Find your place with Merostay.
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-secondary-text leading-relaxed mb-6 sm:mb-8 max-w-xl">
              Download the official Merostay Android application to discover rooms, flats, and hostels with transparent details, verified amenities, and flexible neighborhood search.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6 sm:mb-8">
              {hasPlayUrl ? (
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get Merostay on Google Play"
                  className="w-full sm:w-auto"
                >
                  <Button size="lg" className="w-full sm:w-auto h-12 gap-2 text-sm sm:text-base px-6">
                    <Download className="h-5 w-5" aria-hidden="true" />
                    <span>Download on Google Play</span>
                  </Button>
                </a>
              ) : (
                <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto h-12 gap-2 text-xs sm:text-sm px-5 bg-slate-100 text-slate-500 border border-slate-300 hover:bg-slate-100 cursor-not-allowed shadow-none"
                    disabled
                    aria-disabled="true"
                  >
                    <Download className="h-4 w-4 opacity-60" aria-hidden="true" />
                    <span>Google Play listing coming soon</span>
                  </Button>
                  <span className="text-[11px] text-muted-text">
                    App is currently in rollout. Check back shortly.
                  </span>
                </div>
              )}

              <Link href="/about" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 gap-2 text-xs sm:text-sm px-5">
                  <span>About Merostay</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            {/* App Badges */}
            <div className="pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-medium text-secondary-text">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Android 8.0 or newer</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Free download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Secure account management</span>
              </div>
            </div>
          </div>

          {/* Right Column: Prominent DeviceFrame */}
          <div className="lg:col-span-5 flex justify-center w-full">
            <div className="relative w-full max-w-[280px] sm:max-w-sm">
              <DeviceFrame
                variant="hero"
                screenTitle="Merostay on Android"
                screenSubtitle="Rooms • Flats • Hostels"
                activeCategory="all"
                activeTab="discover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}