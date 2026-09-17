"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, LifeBuoy, Smartphone } from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/constants";

export function DownloadCTA() {
  const hasPlayUrl = typeof GOOGLE_PLAY_URL === "string" && (GOOGLE_PLAY_URL as string).trim().length > 0;

  return (
    <section className="py-10 sm:py-16 bg-slate-900 text-white border-t border-slate-800">
      <div className="container-merostay">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 mb-4 sm:mb-6 ring-1 ring-indigo-500/20">
            <Smartphone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-3 sm:mb-4">
            Ready to find your place?
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            Discover suitable accommodation in your area with the Merostay Android application.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
            {hasPlayUrl ? (
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Merostay on Google Play"
                className="w-full sm:w-auto"
              >
                <Button size="lg" className="w-full sm:w-auto h-12 gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-7">
                  <Download className="h-5 w-5" aria-hidden="true" />
                  <span>Download on Google Play</span>
                </Button>
              </a>
            ) : (
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 gap-2 bg-slate-800 text-slate-400 border border-slate-700 cursor-not-allowed shadow-none"
                disabled
                aria-disabled="true"
              >
                <Download className="h-5 w-5 opacity-60" aria-hidden="true" />
                <span>Google Play listing coming soon</span>
              </Button>
            )}

            <Link href="/support" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 gap-2 border-slate-700 text-white hover:bg-slate-800">
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                <span>Need Support?</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}