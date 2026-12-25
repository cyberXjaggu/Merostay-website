"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/branding/Logo";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setIsMobileMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleButtonRef.current?.focus();
      });
    }
  }, []);

  const openMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
  }, []);

  // Close mobile menu when crossing into desktop breakpoint or changing orientation
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handleChange = () => {
      if (mq.matches) {
        setIsMobileMenuOpen(false);
      }
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Handle Escape, outside click, and body scroll lock while mobile menu is open
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu(true);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (
        drawerRef.current?.contains(target) ||
        toggleButtonRef.current?.contains(target)
      ) {
        return;
      }
      closeMobileMenu(false);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-150",
        isScrolled
          ? "border-[#E1E8F4] bg-white/95 backdrop-blur-md shadow-[0_1px_8px_rgba(16,31,63,0.06)]"
          : "border-[#E7EDF7] bg-white"
      )}
      role="banner"
    >
      <div className="container-merostay">
        <div className="flex h-16 md:h-[76px] items-center justify-between gap-3">
          {/* Brand Logo */}
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-xl px-0.5 -ml-0.5 shrink-0"
            onClick={() => closeMobileMenu(false)}
          >
            <Logo
              size="md"
              className="gap-1 min-[360px]:gap-1.5 [&_img]:h-7 [&_img]:w-7 min-[360px]:[&_img]:h-9 min-[360px]:[&_img]:w-9 sm:[&_img]:h-10 sm:[&_img]:w-10 [&_span]:text-[18px] min-[360px]:[&_span]:text-[22px] sm:[&_span]:text-2xl"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex md:items-center md:gap-8"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                !link.href.includes("#") && pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "inline-flex min-h-[44px] items-center text-[15px] font-medium transition-colors",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-[#354862] hover:text-primary"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5 min-[360px]:gap-2 shrink-0">
            <Link
              href="/download"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-primary px-2.5 min-[360px]:px-3.5 sm:px-5 text-[13px] min-[360px]:text-sm sm:text-[15px] font-semibold text-white transition-colors hover:bg-primary-hover whitespace-nowrap"
              onClick={() => closeMobileMenu(false)}
            >
              <span>Get the app</span>
              <ArrowUpRight className="hidden sm:block h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>

            <button
              ref={toggleButtonRef}
              type="button"
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE4F0] text-dark-navy hover:bg-[#F3F7FD] transition-colors shrink-0"
              onClick={() => {
                if (isMobileMenuOpen) {
                  closeMobileMenu(true);
                } else {
                  openMobileMenu();
                }
              }}
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? "mobile-menu" : undefined}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Conditionally mounted backdrop & drawer so closed links leave tab order & a11y tree */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-16 z-40 bg-dark-navy/35 backdrop-blur-[1px] md:hidden"
            onClick={() => closeMobileMenu(false)}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            id="mobile-menu"
            className="fixed top-16 left-0 right-0 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-white shadow-xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-merostay py-4"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    !link.href.includes("#") && pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors",
                          isActive
                            ? "bg-primary-light text-primary font-semibold"
                            : "text-dark-navy hover:bg-[#F3F7FD] hover:text-primary"
                        )}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => closeMobileMenu(false)}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span
                            className="h-2 w-2 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/about"
                    className={cn(
                      "flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors",
                      pathname === "/about"
                        ? "bg-primary-light text-primary font-semibold"
                        : "text-dark-navy hover:bg-[#F3F7FD] hover:text-primary"
                    )}
                    aria-current={pathname === "/about" ? "page" : undefined}
                    onClick={() => closeMobileMenu(false)}
                  >
                    <span>About</span>
                  </Link>
                </li>
              </ul>

              <div className="mt-4 pt-3 border-t border-border">
                <Link
                  href="/download"
                  onClick={() => closeMobileMenu(false)}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-base font-semibold text-white hover:bg-primary-hover transition-colors"
                >
                  <span>Get the Android app</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-2 text-center text-xs text-muted-text">
                  Check your device on Google Play
                </p>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
