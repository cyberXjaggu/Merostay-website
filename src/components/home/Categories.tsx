"use client";

import { BedDouble, Building, Building2, ArrowRight, CheckCircle2, Info } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
        <div className="max-w-2xl mx-auto text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-secondary-text mb-3 border border-slate-200">
            <span>EXPLORE ACCOMMODATION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-3">
            Built for how you want to live.
          </h2>
          <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
            Merostay organizes accommodation into three distinct categories so you can quickly zero in on the kind of place that fits your routine.
          </p>
        </div>

        {/* Vertical Mobile Cards / 3-col Desktop Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-6xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className={`flex flex-col justify-between rounded-2xl bg-white p-5 sm:p-7 border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 ${cat.colorStyle.cardBorder}`}
              >
                <div>
                  {/* Top Row: Icon, Title & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-xl flex items-center justify-center shadow-xs shrink-0 ${cat.colorStyle.iconBg}`}>
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-dark-navy">
                          {cat.name}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-medium text-muted-text">{cat.tagline}</p>
                      </div>
                    </div>
                    <span className={`text-[10px] sm:text-[11px] font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border ${cat.colorStyle.badge}`}>
                      {cat.badge}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-4">
                    {cat.description}
                  </p>

                  {/* Highlights Checklist */}
                  <ul className="space-y-1.5 mb-5 pt-3 border-t border-slate-100" role="list">
                    {cat.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-secondary-text">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Explore CTA: Large touch target (min 44px) */}
                <div className="pt-2">
                  <Link href="/download" className="block w-full">
                    <Button
                      variant="secondary"
                      fullWidth
                      className="min-h-[44px] h-11 justify-between bg-slate-50 hover:bg-indigo-50/80 active:bg-indigo-100 text-xs sm:text-sm font-semibold text-dark-navy hover:text-primary border-slate-200/80 transition-colors"
                    >
                      <span>Explore in App</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Informational clarification banner */}
        <div className="mt-8 sm:mt-10 max-w-3xl mx-auto rounded-xl bg-indigo-50/60 border border-indigo-100/80 p-3.5 sm:p-4 flex items-start gap-3">
          <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-secondary-text leading-relaxed">
            <strong className="text-dark-navy font-semibold">Note on categories:</strong> These listings and live search filters are managed inside the Merostay Android mobile app. The website serves as an informational platform and does not host an interactive property checkout.
          </p>
        </div>
      </div>
    </section>
  );
}