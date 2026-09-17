"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Smartphone, ArrowRight } from "lucide-react";

export function SupportCTA() {
  return (
    <section className="py-16 sm:py-20 bg-slate-900 text-white border-t border-slate-800">
      <div className="container-merostay">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 mb-6 ring-1 ring-indigo-500/20">
            <Smartphone className="h-6 w-6" aria-hidden="true" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            Looking for accommodation?
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl mx-auto">
            Get the full discovery experience on your Android phone. Explore rooms, flats, and hostels with verified details.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link href="/download">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                <span>Get the Android App</span>
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 border-slate-700 text-white hover:bg-slate-800">
                <span>Learn About Merostay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}