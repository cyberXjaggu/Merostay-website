"use client";

import { Compass, Search, MapPin, ArrowDown } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Compass,
    description:
      "Open the Merostay Android app and select the category that fits your needs: Rooms, Flats, or Hostels.",
  },
  {
    number: "02",
    title: "Explore",
    icon: Search,
    description:
      "Filter by preferred locations, review available amenities, and examine property information with complete clarity.",
  },
  {
    number: "03",
    title: "Find Your Stay",
    icon: MapPin,
    description:
      "Pinpoint your next accommodation and continue your journey directly through the dedicated mobile app.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="section-merostay bg-white" id="how-it-works">
      <div className="container-merostay">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary mb-3 border border-indigo-100">
            <span>SIMPLE PROCESS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-3">
            How it works
          </h2>
          <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
            Three simple steps to start exploring accommodation with Merostay.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Connecting Line */}
          <div
            className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-indigo-200 -z-0"
            aria-hidden="true"
          />

          {/* Steps: Mobile Vertical Flow (01 -> 02 -> 03 with downward indicators) */}
          <div className="flex flex-col md:grid md:grid-cols-3 gap-6 md:gap-8 items-center">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isLast = idx === steps.length - 1;

              return (
                <div key={step.number} className="w-full flex flex-col items-center">
                  <div className="relative flex flex-col items-center text-center group w-full max-w-xs">
                    {/* Step Icon & Number Badge */}
                    <div className="relative z-10 mb-4 sm:mb-6">
                      <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-white border-2 border-indigo-100 shadow-xs flex items-center justify-center text-primary group-hover:border-primary group-hover:shadow-md transition-all duration-200">
                        <Icon className="h-7 w-7 sm:h-8 sm:w-8 text-primary" aria-hidden="true" />
                      </div>
                      <span className="absolute -top-2 -right-2 h-6 w-6 sm:h-7 sm:w-7 rounded-full bg-primary text-white text-[11px] sm:text-xs font-bold flex items-center justify-center shadow-xs">
                        {step.number}
                      </span>
                    </div>

                    {/* Text Content */}
                    <h3 className="text-lg sm:text-xl font-bold text-dark-navy mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile downward flow arrow (hidden on desktop) */}
                  {!isLast && (
                    <div className="md:hidden my-3 flex items-center justify-center text-indigo-400">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 border border-indigo-100">
                        <ArrowDown className="h-3.5 w-3.5 text-primary" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}