"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  MapPin,
  BedDouble,
  Building,
  Building2,
  Home,
  ShieldCheck,
  Users,
  Smartphone,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/constants";
import { Button } from "@/components/ui/button";

// Google Play brand icon
function GooglePlayIcon({ className = "h-5 w-5 shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M3.609 1.814C3.25 2.19 3 2.76 3 3.51v16.98c0 .75.25 1.32.609 1.696l.09.084 9.53-9.53v-.22L3.7 1.73l-.091.084z"
        fill="#00D3FF"
      />
      <path
        d="M16.41 15.63l-3.18-3.18v-.22l3.18-3.18.07.04 3.77 2.14c1.08.61 1.08 1.62 0 2.24l-3.77 2.13-.07.03z"
        fill="#FFCE00"
      />
      <path
        d="M13.23 12.45L3.61 22.07c.41.44 1.1.49 1.88.06l10.99-6.25-3.25-3.43z"
        fill="#FF3A44"
      />
      <path
        d="M13.23 11.55l3.25-3.43-10.99-6.25c-.78-.44-1.47-.38-1.88.05L13.23 11.55z"
        fill="#00E676"
      />
    </svg>
  );
}

const featurePillars = [
  {
    icon: Home,
    title: "Wide Choices",
    description: "Rooms, flats and hostels in one place.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Listings",
    description: "Reliable and transparent information.",
  },
  {
    icon: Users,
    title: "For Everyone",
    description: "Built for students, professionals and owners.",
  },
  {
    icon: Smartphone,
    title: "On the Go",
    description: "Take Merostay with you anywhere.",
  },
];

export function Hero() {
  const isPlayStoreAvailable =
    typeof GOOGLE_PLAY_URL === "string" && (GOOGLE_PLAY_URL as string).trim().length > 0;

  return (
    <section className="relative overflow-hidden bg-white pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-slate-100">
      <div className="container-merostay">
        {/* Main 2-column Hero: Mobile stacks cleanly (Text -> CTAs -> Proof -> Visual) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* 1. Eyebrow */}
            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary border border-indigo-100/80">
                <Smartphone className="h-3 w-3" />
                <span>FIND YOUR PLACE</span>
              </span>
            </div>

            {/* 2. Responsive Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-dark-navy leading-[1.15] mb-3 sm:mb-4">
              Rooms. Flats. Hostels. <br />
              <span className="text-primary">With Merostay.</span>
            </h1>

            {/* 3. Description */}
            <p className="text-sm sm:text-base lg:text-lg text-secondary-text leading-relaxed mb-6 max-w-xl">
              Discover suitable accommodation near you with transparent details, verified amenities, and flexible search. Simple. Reliable. For a better stay.
            </p>

            {/* 4 & 5. Primary & Secondary CTA Buttons (Full width stacked on mobile, row on tablet/desktop) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              {isPlayStoreAvailable ? (
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button size="lg" className="w-full sm:w-auto h-12 gap-2.5 px-6 font-semibold shadow-xs">
                    <GooglePlayIcon className="h-5 w-5" />
                    <span>Get it on Google Play</span>
                  </Button>
                </a>
              ) : (
                <Link href="/download" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto h-12 gap-2.5 px-6 font-semibold shadow-xs">
                    <GooglePlayIcon className="h-5 w-5" />
                    <span>Get the App</span>
                  </Button>
                </Link>
              )}

              <Link href="#categories" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto h-12 gap-2 px-5 font-semibold text-secondary-text hover:text-foreground"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            {!isPlayStoreAvailable && (
              <p className="text-xs text-muted-text font-medium -mt-3 mb-6">
                Coming soon on Google Play • Android App
              </p>
            )}

            {/* 6. Social Proof / Trust Badge Strip */}
            <div className="flex items-center gap-3 pt-1">
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                <div className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white overflow-hidden shadow-xs">
                  <Image
                    src="/images/avatars/avatar-1.jpg"
                    alt="Student user avatar"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white overflow-hidden shadow-xs">
                  <Image
                    src="/images/avatars/avatar-2.jpg"
                    alt="Professional user avatar"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-8 w-8 sm:h-9 sm:w-9 rounded-full ring-2 ring-white overflow-hidden shadow-xs">
                  <Image
                    src="/images/avatars/avatar-3.jpg"
                    alt="Property owner avatar"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                Trusted by students, professionals & property owners.
              </p>
            </div>
          </div>

          {/* 7. Product Visual (Photo + Discovery Card) */}
          <div className="lg:col-span-6 relative w-full overflow-visible">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              {/* Bedroom Photo Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-100 shadow-lg bg-slate-100">
                <Image
                  src="/images/hero-bedroom.jpg"
                  alt="Cozy modern accommodation discovered on Merostay"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                  className="object-cover"
                />

                {/* Ambient photo overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* "A better place awaits" stylish accent */}
                <div className="absolute top-3 right-4 sm:top-5 sm:right-6 pointer-events-none">
                  <span
                    className="inline-block text-base sm:text-xl font-semibold text-white/95 tracking-wide drop-shadow-md text-right leading-tight"
                    style={{
                      textShadow: "0 2px 10px rgba(0,0,0,0.6), 0 0 20px rgba(99, 102, 241, 0.4)",
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                  >
                    A better <br /> place awaits
                  </span>
                </div>
              </div>

              {/* Floating Accommodation Discovery Card (Mobile-friendly, no overflow) */}
              <div className="relative -mt-12 sm:-mt-16 mx-2 sm:mx-6 rounded-2xl border border-slate-100/90 bg-white/95 p-3.5 sm:p-5 shadow-xl backdrop-blur-md">
                {/* Search Input Bar Mockup */}
                <Link
                  href="/download"
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/90 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-slate-500 transition-colors hover:border-slate-300 hover:bg-white mb-2.5 sm:mb-3"
                  title="Discover accommodation in the Merostay App"
                >
                  <div className="flex items-center gap-2 truncate">
                    <Search className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors shrink-0" />
                    <span className="truncate text-xs sm:text-sm">Search area, college, property...</span>
                  </div>
                  <SlidersHorizontal className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 group-hover:text-slate-600 transition-colors shrink-0 ml-1.5" />
                </Link>

                {/* Location indicator */}
                <div className="mb-2.5 sm:mb-3 flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>Butwal, Nepal</span>
                  <ChevronRight className="h-3 w-3 shrink-0" />
                </div>

                {/* Category Pills (Rooms, Flats, Hostels) */}
                <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                  <Link
                    href="/download"
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-indigo-100 bg-indigo-50/70 p-2 sm:p-3 text-center transition-all hover:bg-indigo-100/80 active:scale-95 group"
                  >
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 group-hover:scale-105 transition-transform">
                      <BedDouble className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-indigo-900">Room</span>
                  </Link>

                  <Link
                    href="/download"
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-emerald-100 bg-emerald-50/70 p-2 sm:p-3 text-center transition-all hover:bg-emerald-100/80 active:scale-95 group"
                  >
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 group-hover:scale-105 transition-transform">
                      <Building className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-emerald-900">Flat</span>
                  </Link>

                  <Link
                    href="/download"
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-amber-100 bg-amber-50/70 p-2 sm:p-3 text-center transition-all hover:bg-amber-100/80 active:scale-95 group"
                  >
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 group-hover:scale-105 transition-transform">
                      <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-bold text-amber-900">Hostel</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pillars Strip (Wide Choices, Verified Listings, For Everyone, On the Go) */}
        <div className="mt-10 sm:mt-16 pt-8 sm:pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {featurePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex flex-col items-center text-center p-2 rounded-xl"
              >
                <div className="mb-2.5 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-indigo-50/70 border border-indigo-100/80 text-primary">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.75} />
                </div>
                <h3 className="text-xs sm:text-sm md:text-base font-bold text-dark-navy mb-0.5 sm:mb-1">
                  {pillar.title}
                </h3>
                <p className="text-[11px] sm:text-xs text-secondary-text leading-relaxed max-w-[180px]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}