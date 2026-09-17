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
} from "lucide-react";
import { GOOGLE_PLAY_URL } from "@/lib/constants";

// Google Play triangular brand icon
function GooglePlayIcon({ className = "h-5 w-5" }: { className?: string }) {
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
    <section className="relative overflow-hidden bg-white pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-slate-100">
      <div className="container-merostay">
        {/* Main 2-column Hero */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Messaging, CTAs, Social Proof */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                FIND YOUR PLACE
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-dark-navy leading-[1.12] mb-5">
              Rooms. Flats. Hostels. <br />
              <span className="text-primary">With Merostay.</span>
            </h1>

            {/* Supporting text */}
            <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-8 max-w-lg">
              Discover suitable accommodation near you. <br className="hidden sm:inline" />
              Simple. Reliable. For a better stay.
            </p>

            {/* Google Play CTA */}
            <div className="mb-8">
              {isPlayStoreAvailable ? (
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-white font-semibold text-base shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                >
                  <GooglePlayIcon className="h-6 w-6" />
                  <span>Get it on Google Play</span>
                </a>
              ) : (
                <Link
                  href="/download"
                  className="inline-flex items-center gap-3 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-white font-semibold text-base shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
                >
                  <GooglePlayIcon className="h-6 w-6" />
                  <span>Get it on Google Play</span>
                </Link>
              )}

              <p className="mt-2 text-xs text-muted-text font-medium">
                Coming soon on Google Play
              </p>
            </div>

            {/* Social Proof / Trust Badge */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2 overflow-hidden">
                <div className="relative h-9 w-9 rounded-full ring-2 ring-white overflow-hidden shadow-sm">
                  <Image
                    src="/images/avatars/avatar-1.jpg"
                    alt="Student user"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-9 w-9 rounded-full ring-2 ring-white overflow-hidden shadow-sm">
                  <Image
                    src="/images/avatars/avatar-2.jpg"
                    alt="Professional user"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                <div className="relative h-9 w-9 rounded-full ring-2 ring-white overflow-hidden shadow-sm">
                  <Image
                    src="/images/avatars/avatar-3.jpg"
                    alt="Property owner"
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-600 leading-snug">
                Trusted by students, professionals and property owners.
              </p>
            </div>
          </div>

          {/* Right Column: Hero Photo with Overlay Search & Category Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Bedroom Photo Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-100 shadow-xl bg-slate-100">
                <Image
                  src="/images/hero-bedroom.jpg"
                  alt="Cozy modern bedroom accommodation discovered on Merostay"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                {/* Ambient photo overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* "A better place awaits" stylish accent */}
                <div className="absolute top-4 right-5 sm:top-6 sm:right-6 pointer-events-none">
                  <span
                    className="inline-block text-lg sm:text-xl font-semibold text-white/95 tracking-wide drop-shadow-md"
                    style={{
                      textShadow: "0 2px 10px rgba(0,0,0,0.6), 0 0 20px rgba(99, 102, 241, 0.4)",
                      fontFamily: "var(--font-inter), sans-serif",
                    }}
                  >
                    A better <br /> place awaits
                  </span>
                </div>
              </div>

              {/* Floating Accommodation Discovery Card */}
              <div className="relative -mt-16 sm:-mt-20 mx-4 sm:mx-6 rounded-2xl border border-slate-100/90 bg-white/95 p-4 sm:p-5 shadow-2xl backdrop-blur-md">
                {/* Search Input Bar Mockup */}
                <Link
                  href="/download"
                  className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-xs sm:text-sm text-slate-500 transition-colors hover:border-slate-300 hover:bg-white mb-3"
                  title="Discover accommodation in the Merostay App"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Search className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors shrink-0" />
                    <span className="truncate">Search area, college, property...</span>
                  </div>
                  <SlidersHorizontal className="h-4 w-4 text-slate-400 group-hover:text-slate-600 transition-colors shrink-0 ml-2" />
                </Link>

                {/* Location indicator */}
                <div className="mb-3.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Butwal, Nepal</span>
                  <ChevronRight className="h-3 w-3" />
                </div>

                {/* Category Pills (Rooms, Flats, Hostels) */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <Link
                    href="/download"
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-indigo-100 bg-indigo-50/70 p-2.5 sm:p-3 text-center transition-all hover:bg-indigo-100/80 hover:shadow-xs group"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 group-hover:scale-105 transition-transform">
                      <BedDouble className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-indigo-900">Room</span>
                  </Link>

                  <Link
                    href="/download"
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-emerald-100 bg-emerald-50/70 p-2.5 sm:p-3 text-center transition-all hover:bg-emerald-100/80 hover:shadow-xs group"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 group-hover:scale-105 transition-transform">
                      <Building className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-emerald-900">Flat</span>
                  </Link>

                  <Link
                    href="/download"
                    className="flex flex-col items-center justify-center gap-1 rounded-xl border border-amber-100 bg-amber-50/70 p-2.5 sm:p-3 text-center transition-all hover:bg-amber-100/80 hover:shadow-xs group"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 group-hover:scale-105 transition-transform">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-amber-900">Hostel</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pillars Strip (Wide Choices, Verified Listings, For Everyone, On the Go) */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {featurePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50/70 border border-indigo-100/80 text-primary">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-1">
                  {pillar.title}
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed max-w-[200px]">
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