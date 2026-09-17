"use client";

import { BedDouble, Building, Building2, ArrowRight, CheckCircle2, Info } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    id: "rooms",
    name: "Rooms",
    tagline: "Single & Shared Spaces",
    badge: "Individual Living",
    icon: BedDouble,
    description: "Find private single rooms or shared setups tailored for students and working professionals.",
    highlights: ["Single & shared options", "Verified basic amenities", "Budget-conscious selections"],
    colorStyle: {
      badge: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
      iconBg: "bg-indigo-600 text-white",
      cardBorder: "hover:border-indigo-300",
    },
  },
  {
    id: "flats",
    name: "Flats & Apartments",
    tagline: "Independent Living",
    badge: "Private Homes",
    icon: Building,
    description: "Discover self-contained flats and apartments with private living areas, kitchens, and extra space.",
    highlights: ["1BHK, 2BHK and larger", "Independent access", "Family or group living"],
    colorStyle: {
      badge: "bg-slate-100 text-slate-700 border-slate-200",
      iconBg: "bg-dark-navy text-white",
      cardBorder: "hover:border-slate-400",
    },
  },
  {
    id: "hostels",
    name: "Hostels",
    tagline: "Student & Community Housing",
    badge: "Managed Stays",
    icon: Building2,
    description: "Explore student hostels with community facilities, meal arrangements, and security provisions.",
    highlights: ["Boys & Girls options", "Meals & security facilities", "Predictable monthly costs"],
    colorStyle: {
      badge: "bg-amber-50 text-amber-800 border-amber-200/80",
      iconBg: "bg-indigo-700 text-white",
      cardBorder: "hover:border-amber-300",
    },
  },
] as const;

export function Categories() {
  return (
    <section className="section-merostay bg-slate-50/60 border-y border-slate-200/70" id="categories">
      <div className="container-merostay">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-secondary-text mb-3 border border-slate-200">
            <span>EXPLORE ACCOMMODATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-navy mb-4">
            Built for how you want to live.
          </h2>
          <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
            Merostay organizes accommodation into three distinct categories so you can quickly zero in on the kind of place that fits your routine.
          </p>
        </div>

        {/* 3 Differentiated Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={`group flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-8 border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 ${cat.colorStyle.cardBorder}`}
              >
                <div>
                  {/* Top Row: Icon & Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center shadow-xs ${cat.colorStyle.iconBg}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${cat.colorStyle.badge}`}>
                      {cat.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="mb-3">
                    <h3 className="text-xl font-bold text-dark-navy group-hover:text-primary transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs font-medium text-muted-text mt-0.5">{cat.tagline}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-secondary-text leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  {/* Highlights Checklist */}
                  <ul className="space-y-2 mb-8 pt-4 border-t border-slate-100" role="list">
                    {cat.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-secondary-text">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA: Points to App Download */}
                <div className="pt-2">
                  <Link
                    href="/download"
                    className="inline-flex items-center justify-between w-full rounded-xl bg-slate-50 hover:bg-indigo-50/80 px-4 py-2.5 text-xs font-semibold text-dark-navy hover:text-primary border border-slate-200/80 transition-all duration-150"
                  >
                    <span>Explore in App</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informational clarification banner */}
        <div className="mt-10 max-w-3xl mx-auto rounded-xl bg-indigo-50/60 border border-indigo-100/80 p-4 flex items-start gap-3">
          <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-secondary-text leading-relaxed">
            <strong className="text-dark-navy font-semibold">Note on categories:</strong> These listings and live search filters are managed inside the Merostay Android mobile app. The website serves as an informational platform and does not host an interactive property checkout.
          </p>
        </div>
      </div>
    </section>
  );
}