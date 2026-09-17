"use client";

import { Compass, Search, MapPin } from "lucide-react";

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
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary mb-3 border border-indigo-100">
            <span>SIMPLE PROCESS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-navy mb-4">
            How it works
          </h2>
          <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
            Three simple steps to start exploring accommodation with Merostay.
          </p>
        </div>

        {/* Steps Grid with Connecting Line */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Connecting Line */}
          <div
            className="hidden md:block absolute top-10 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-indigo-200 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step Icon & Number Badge */}
                  <div className="relative z-10 mb-6">
                    <div className="h-20 w-20 rounded-2xl bg-white border-2 border-indigo-100 shadow-sm flex items-center justify-center text-primary group-hover:border-primary group-hover:shadow-md transition-all duration-200">
                      <Icon className="h-8 w-8 text-primary" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shadow-xs">
                      {step.number}
                    </span>
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl font-bold text-dark-navy mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-secondary-text leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}