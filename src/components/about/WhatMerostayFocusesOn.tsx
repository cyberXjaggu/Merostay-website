"use client";

import { Sparkles, Eye, UserCheck } from "lucide-react";

const principles = [
  {
    number: "01",
    title: "SIMPLE",
    icon: Sparkles,
    badge: "Frictionless",
    description: "Keep accommodation discovery straightforward, focused, and intuitive to navigate on mobile devices.",
  },
  {
    number: "02",
    title: "CLEAR",
    icon: Eye,
    badge: "Transparent",
    description: "Present useful accommodation information, pricing indications, and amenities in an easily digestible format.",
  },
  {
    number: "03",
    title: "USER-CENTRIC",
    icon: UserCheck,
    badge: "Human-First",
    description: "Design every screen around the real-world needs of people searching for their next place to stay.",
  },
] as const;

export function WhatMerostayFocusesOn() {
  return (
    <section className="section-merostay bg-slate-50 border-y border-slate-200/80">
      <div className="container-merostay">
        <header className="max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary mb-3 border border-indigo-100">
            <span>CORE PHILOSOPHY</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-3">
            What Merostay focuses on
          </h2>
          <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
            Three guiding product principles drive how we design and build the Merostay accommodation experience.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl">
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <div
                key={principle.number}
                className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-xs hover:shadow-sm hover:border-indigo-200 transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-indigo-50 text-primary flex items-center justify-center">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </div>
                    <span className="text-xl sm:text-2xl font-black text-slate-200 tracking-wider">
                      {principle.number}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-dark-navy mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {principle.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <span className="inline-block text-[10px] sm:text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                    {principle.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}