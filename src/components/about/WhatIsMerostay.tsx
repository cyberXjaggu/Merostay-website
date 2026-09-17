import { Compass, Home, Smartphone } from "lucide-react";

export function WhatIsMerostay() {
  return (
    <section className="section-merostay bg-white" id="what-is-merostay">
      <div className="container-merostay">
        <div className="max-w-3xl mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-secondary-text mb-3 border border-slate-200">
            <span>PLATFORM OVERVIEW</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-3 sm:mb-4">
            What is Merostay?
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-secondary-text leading-relaxed">
            Merostay brings accommodation discovery into one simple experience, helping users explore rooms, flats, and hostels while giving property owners a way to present and manage their listings through the Merostay platform.
          </p>
        </div>

        {/* 2-Column Split: For Searchers & For Owners */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 max-w-5xl mb-8 sm:mb-10">
          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-5 sm:p-8">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-indigo-50 text-primary flex items-center justify-center mb-4 sm:mb-6">
              <Compass className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-dark-navy mb-2 sm:mb-3">
              For Accommodation Seekers
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
              The platform connects people looking for accommodation with available options through a clean, mobile-first interface. Users can browse accommodation types, review property information, and continue their search through the Merostay Android application.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-5 sm:p-8">
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mb-4 sm:mb-6">
              <Home className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-dark-navy mb-2 sm:mb-3">
              For Property Owners
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
              Property owners have a direct, organized venue to present listings with clear descriptions, amenities, and location indicators, reaching people actively seeking their specific type of stay.
            </p>
          </div>
        </div>

        {/* Informational Transparency Callout */}
        <div className="max-w-5xl rounded-2xl bg-indigo-50/60 border border-indigo-100/90 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4">
          <div className="p-2.5 sm:p-3 rounded-xl bg-indigo-600 text-white shrink-0">
            <Smartphone className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
          </div>
          <div className="text-xs sm:text-sm text-secondary-text leading-relaxed">
            <strong className="text-dark-navy font-semibold block mb-1">
              Static Discovery Layer & Mobile Application
            </strong>
            Merostay does not currently handle bookings, visit requests, or messaging on the website. The website serves as a discovery and information layer that directs users to the Android mobile application for the full experience.
          </div>
        </div>
      </div>
    </section>
  );
}