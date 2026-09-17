"use client";

import Image from "next/image";
import { Eye, Compass, Heart, Quote } from "lucide-react";

const valueCards = [
  {
    icon: Eye,
    title: "Our Vision",
    description: "A world where finding a place to stay is simple and stress-free.",
  },
  {
    icon: Compass,
    title: "Our Mission",
    description: "Connect people with the right accommodation through technology.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description: "Trust, simplicity, accessibility and a better living experience.",
  },
];

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-slate-100">
      <div className="container-merostay">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Mission & Principles */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Eyebrow */}
            <div className="mb-2 sm:mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                ABOUT MEROSTAY
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-dark-navy leading-[1.15] mb-3 sm:mb-4">
              Making Accommodation <br className="hidden sm:inline" />
              Simple for Everyone
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-secondary-text leading-relaxed mb-6 sm:mb-8 max-w-xl">
              Merostay is a property discovery platform designed to help users find rooms, flats and hostels, and to help property owners connect with genuine seekers.
            </p>

            {/* 3 Value Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {valueCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="flex flex-col rounded-2xl border border-slate-200/90 bg-slate-50/60 p-3.5 sm:p-4 transition-all hover:bg-slate-50 hover:shadow-2xs"
                  >
                    <div className="mb-2.5 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-indigo-50 text-primary border border-indigo-100/60">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h2 className="text-xs sm:text-sm font-bold text-dark-navy mb-0.5">{card.title}</h2>
                    <p className="text-[11px] sm:text-xs text-secondary-text leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Living Room Image + Quote Overlay */}
          <div className="lg:col-span-6 relative w-full">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              {/* Living Room Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-100 shadow-lg bg-slate-100">
                <Image
                  src="/images/about-living-room.jpg"
                  alt="Bright modern living room space representing comfortable accommodation"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
                  className="object-cover"
                />

                {/* Subtle soft gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Quote Card Overlay (safe margins on 320px) */}
              <div className="relative -mt-10 sm:-mt-14 mx-2 sm:mx-6 rounded-2xl border border-slate-100/90 bg-white/95 p-3.5 sm:p-5 shadow-xl backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-primary border border-indigo-100/60">
                    <Quote className="h-4 w-4 sm:h-5 sm:w-5 fill-primary/20" />
                  </div>
                  <div>
                    <blockquote className="text-xs sm:text-sm md:text-base font-semibold text-dark-navy leading-snug">
                      &ldquo;A better stay leads to a brighter tomorrow.&rdquo;
                    </blockquote>
                    <p className="mt-1 text-[11px] sm:text-xs text-secondary-text font-medium">
                      &mdash; The Merostay Team
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}