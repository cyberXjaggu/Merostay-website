"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LogoIcon } from "@/components/branding/Logo";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/constants";
import { Menu, X, ArrowUpRight, Smartphone } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  // Handle ESC key and body scroll lock
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-border shadow-xs"
          : "bg-white/80 backdrop-blur-sm border-b border-border/60"
      )}
      role="banner"
    >
      <div className="container-merostay">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 flex-shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg py-1"
            aria-label="Merostay Home"
          >
            <div className="transition-transform duration-200 group-hover:scale-105">
              <LogoIcon size="md" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-foreground tracking-tight leading-none">
                Merostay
              </span>
              <span className="text-[10px] text-muted-text font-medium tracking-wide">
                Accommodation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex md:items-center md:gap-1 bg-slate-50/80 px-2 py-1 rounded-full border border-slate-200/80"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? "bg-white text-primary shadow-xs font-semibold"
                      : "text-secondary-text hover:text-foreground hover:bg-slate-100/70"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:flex md:items-center md:gap-3">
            <Link href="/download">
              <Button size="md" className="gap-2 shadow-xs hover:shadow-sm font-medium">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Get the App</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center rounded-xl p-2.5 text-secondary-text hover:text-foreground hover:bg-slate-100 border border-slate-200/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop & Drawer */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 z-40 bg-slate-950/40 backdrop-blur-xs md:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-menu"
        className={cn(
          "md:hidden fixed top-16 left-0 right-0 z-50 bg-white border-b border-border shadow-xl transition-all duration-200 ease-in-out",
          isMobileMenuOpen
            ? "max-h-[85vh] opacity-100 overflow-y-auto"
            : "max-h-0 opacity-0 overflow-hidden pointer-events-none"
        )}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <div className="container-merostay py-5 space-y-4">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 text-base font-medium rounded-xl transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-secondary-text hover:text-foreground hover:bg-slate-50"
                  )}
                  aria-current={isActive ? "page" : undefined}
                  onClick={closeMobileMenu}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-border flex flex-col gap-2.5">
            <Link href="/download" onClick={closeMobileMenu}>
              <Button fullWidth size="lg" className="gap-2 justify-center">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Get the App</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
              </Button>
            </Link>
            <p className="text-center text-xs text-muted-text">
              Available for Android devices
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}