"use client";

import { Sparkles, Eye, HeartHandshake, Check } from "lucide-react";

const principles = [
  {
    id: "simple",
    title: "Simple",
    icon: Sparkles,
    badge: "Friction-Free",
    description:
      "A straightforward mobile experience built to discover accommodation quickly without confusing layouts or unnecessary steps.",
    points: ["Quick category switching", "Intuitive search and filters", "Zero clutter"],
  },
  {
    id: "clear",
    title: "Clear",
    icon: Eye,
    badge: "High Transparency",
    description:
      "Helpful property information, location indicators, and essential stay amenities presented in an easy-to-read structure.",
    points: ["Key property amenities", "Accurate category descriptions", "Straightforward details"],
  },
  {
    id: "user-centric",
    title: "User-Centric",
    icon: HeartHandshake,
    badge: "Human-Designed",
    description:
      "Engineered from the ground up around real individuals looking for rooms, flats, and hostels in their target neighborhoods.",
    points: ["Designed for mobile convenience", "Privacy and account control", "Direct support access"],
  },
] as const;

export function WhyMerostay() {
  return (
    <section className="section-merostay bg-white" id="why-merostay">
      <div className="container-merostay">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary mb-4 border border-indigo-100">
              <span>PRODUCT VALUES</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-dark-navy leading-[1.15] mb-6">
              Accommodation discovery, without unnecessary complexity.
            </h2>

            <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-8">
              Finding your next room, flat, or hostel should be intuitive. Merostay focuses exclusively on making discovery straightforward, transparent, and genuinely practical.
            </p>

            <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-6 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-text">
                The Merostay Standard
              </h4>
              <p className="text-sm text-secondary-text leading-relaxed">
                We remove the clutter so you can focus on finding a comfortable place that fits your schedule, lifestyle, and budget.
              </p>
            </div>
          </div>

          {/* Right Column: Stacked Editorial Principle Cards */}
          <div className="lg:col-span-7 space-y-6">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <div
                  key={principle.id}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 sm:p-8 hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold text-dark-navy">
                          {principle.title}
                        </h3>
                        <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                          {principle.badge}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-text leading-relaxed mb-4">
                        {principle.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 border-t border-slate-200/60">
                        {principle.points.map((pt, i) => (
                          <div key={i} className="flex items-center gap-1.5 text-xs text-secondary-text">
                            <Check className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                            <span className="truncate">{pt}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}