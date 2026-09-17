"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Wifi, BatteryMedium, Search, Home, Bookmark, User, BedDouble, Building, Building2 } from "lucide-react";
import { LogoIcon } from "@/components/branding/Logo";

interface DeviceFrameProps {
  imageSrc?: string;
  imageAlt?: string;
  screenTitle?: string;
  screenSubtitle?: string;
  activeCategory?: "rooms" | "flats" | "hostels" | "all";
  activeTab?: "discover" | "saved" | "profile";
  variant?: "hero" | "showcase" | "compact";
  className?: string;
}

export function DeviceFrame({
  imageSrc,
  imageAlt = "Merostay Android App Screen",
  screenTitle = "Discover Accommodations",
  screenSubtitle = "Rooms, Flats & Hostels",
  activeCategory = "all",
  activeTab = "discover",
  variant = "hero",
  className,
}: DeviceFrameProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={cn(
        "relative mx-auto select-none rounded-[2.25rem] sm:rounded-[2.5rem] bg-slate-950 p-2.5 sm:p-3 shadow-2xl ring-1 ring-slate-800/80 w-full",
        variant === "hero" && "max-w-[270px] sm:max-w-[320px] md:max-w-[350px]",
        variant === "showcase" && "max-w-[260px] sm:max-w-[290px]",
        variant === "compact" && "max-w-[240px]",
        className
      )}
      style={{
        boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.05)",
      }}
      aria-label={imageAlt}
    >
      {/* Outer physical phone bezel */}
      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] bg-slate-900 border border-slate-800 flex flex-col justify-between">
        {/* Status Bar */}
        <div className="relative z-20 flex h-6 sm:h-7 w-full items-center justify-between px-4 sm:px-6 pt-1.5 sm:pt-2 text-[10px] sm:text-[11px] font-medium text-slate-300">
          <span>9:41</span>
          {/* Camera cutout */}
          <div className="absolute left-1/2 top-1.5 sm:top-2 h-3 w-3 sm:h-3.5 sm:w-3.5 -translate-x-1/2 rounded-full bg-slate-950 ring-1 ring-slate-800" />
          <div className="flex items-center gap-1 sm:gap-1.5">
            <Wifi className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            <span className="text-[9px] sm:text-[10px] font-bold">5G</span>
            <BatteryMedium className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </div>
        </div>

        {/* Screen Content */}
        {imageSrc && !imageError ? (
          <div className="relative flex-1 w-full overflow-hidden">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 768px) 280px, 360px"
              className="object-cover object-top"
              onError={() => setImageError(true)}
            />
          </div>
        ) : (
          <div className="flex flex-1 flex-col justify-between bg-slate-950/90 text-slate-100 p-3 sm:p-4">
            {/* App Top Bar */}
            <div>
              <div className="flex items-center justify-between pb-2.5 sm:pb-3 pt-0.5 sm:pt-1 border-b border-slate-800/80">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <LogoIcon size="sm" variant="light" />
                  <span className="font-bold text-xs sm:text-sm text-white tracking-tight">Merostay</span>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-medium text-indigo-400 border border-indigo-500/20">
                  Android App
                </div>
              </div>

              {/* In-app Search Bar Placeholder */}
              <div className="mt-2.5 sm:mt-3 flex items-center gap-2 rounded-xl bg-slate-900/90 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs text-slate-400 border border-slate-800">
                <Search className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-slate-400 shrink-0" />
                <span className="text-slate-400 truncate">Search location or type...</span>
              </div>

              {/* Category Chips */}
              <div className="mt-2.5 sm:mt-3 flex items-center gap-1 overflow-x-hidden">
                {[
                  { key: "all", label: "All" },
                  { key: "rooms", label: "Rooms", icon: BedDouble },
                  { key: "flats", label: "Flats", icon: Building },
                  { key: "hostels", label: "Hostels", icon: Building2 },
                ].map((cat) => {
                  const Icon = cat.icon;
                  const isActive = activeCategory === cat.key;
                  return (
                    <div
                      key={cat.key}
                      className={cn(
                        "flex items-center gap-1 rounded-lg px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-medium transition-colors whitespace-nowrap",
                        isActive
                          ? "bg-primary text-white shadow-xs"
                          : "bg-slate-900 text-slate-400 border border-slate-800/80"
                      )}
                    >
                      {Icon && <Icon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />}
                      <span>{cat.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Structured Accommodation Preview Card */}
              <div className="mt-2.5 sm:mt-3.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-2 sm:p-2.5">
                <div className="relative aspect-[16/10] w-full rounded-lg bg-gradient-to-br from-indigo-950/60 to-slate-900 flex flex-col justify-between p-2 sm:p-2.5 border border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-indigo-600/90 px-1.5 py-0.5 text-[8px] sm:text-[9px] font-semibold text-white tracking-wide uppercase">
                      Featured
                    </span>
                    <span className="rounded-full bg-slate-950/60 p-1 text-slate-300">
                      <Bookmark className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] sm:text-[10px] text-indigo-300 font-medium">{screenSubtitle}</span>
                    <h4 className="text-[11px] sm:text-xs font-semibold text-white leading-snug truncate">{screenTitle}</h4>
                  </div>
                </div>

                <div className="mt-2 sm:mt-2.5 flex items-center justify-between text-[10px] sm:text-[11px]">
                  <div className="flex items-center gap-1 text-slate-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>Available now</span>
                  </div>
                  <span className="font-semibold text-indigo-400">Explore in App</span>
                </div>
              </div>
            </div>

            {/* Bottom In-app Navigation Bar */}
            <div className="mt-2 flex items-center justify-around rounded-xl border border-slate-800/80 bg-slate-900/80 py-1.5 sm:py-2 px-1 text-slate-400">
              <div
                className={cn(
                  "flex flex-col items-center gap-0.5",
                  activeTab === "discover" ? "text-indigo-400" : "text-slate-400"
                )}
              >
                <Home className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-[8px] sm:text-[9px] font-medium">Discover</span>
              </div>
              <div
                className={cn(
                  "flex flex-col items-center gap-0.5",
                  activeTab === "saved" ? "text-indigo-400" : "text-slate-400"
                )}
              >
                <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-[8px] sm:text-[9px] font-medium">Saved</span>
              </div>
              <div
                className={cn(
                  "flex flex-col items-center gap-0.5",
                  activeTab === "profile" ? "text-indigo-400" : "text-slate-400"
                )}
              >
                <User className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                <span className="text-[8px] sm:text-[9px] font-medium">Profile</span>
              </div>
            </div>
          </div>
        )}

        {/* Android Navigation bar pill */}
        <div className="relative z-20 flex h-3.5 sm:h-4 w-full items-center justify-center pb-0.5 sm:pb-1">
          <div className="h-1 w-20 sm:w-24 rounded-full bg-slate-700" />
        </div>
      </div>
    </div>
  );
}
