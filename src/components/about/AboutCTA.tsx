"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Smartphone, ArrowRight } from "lucide-react";

export function AboutCTA() {
  return (
    <section className="py-10 sm:py-16 bg-slate-900 text-white border-t border-slate-800">
      <div className="container-merostay">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 mb-4 sm:mb-6 ring-1 ring-indigo-500/20">
            <Smartphone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-3 sm:mb-4">
            Explore Merostay on Android.
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
            Discover the Merostay experience through the Android mobile application. Free to download and explore.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full sm:w-auto">
            <Link href="/download" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-12 gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-7">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                <span>Get the App</span>
              </Button>
            </Link>
            <Link href="/support" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto h-12 gap-2 border-slate-700 text-white hover:bg-slate-800">
                <span>Support Center</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}