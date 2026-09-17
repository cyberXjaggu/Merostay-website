import Link from "next/link";
import { LogoIcon } from "@/components/branding/Logo";
import { Smartphone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200" role="contentinfo">
      <div className="container-merostay py-8 sm:py-12">
        {/* Main Footer Layout: Clean vertical stack on mobile, 4-column row on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-8 border-b border-slate-100">
          {/* Brand & Short Description Column */}
          <div className="md:col-span-4 lg:col-span-5 flex flex-col items-start">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 mb-2"
              aria-label="Merostay Home"
            >
              <LogoIcon size="md" variant="default" />
              <span className="font-bold text-xl text-dark-navy tracking-tight">
                Merostay
              </span>
            </Link>
            <p className="text-sm text-secondary-text leading-relaxed max-w-sm">
              A better place awaits. Merostay is a property discovery platform connecting seekers with rooms, flats, and hostels.
            </p>
          </div>

          {/* Navigation Links Columns */}
          <div className="md:col-span-8 lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* Explore Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark-navy mb-3">
                Explore
              </h4>
              <ul className="space-y-1" role="list">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About" },
                  { href: "/support", label: "Support" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center min-h-[44px] py-1 text-sm text-secondary-text hover:text-primary active:text-primary transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark-navy mb-3">
                Legal
              </h4>
              <ul className="space-y-1" role="list">
                {[
                  { href: "/privacy", label: "Privacy" },
                  { href: "/terms", label: "Terms" },
                  { href: "/delete-account", label: "Account Deletion" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex items-center min-h-[44px] py-1 text-sm text-secondary-text hover:text-primary active:text-primary transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* App Section */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark-navy mb-3">
                App
              </h4>
              <ul className="space-y-2" role="list">
                <li>
                  <Link
                    href="/download"
                    className="inline-flex items-center gap-1.5 min-h-[44px] py-1 text-sm font-semibold text-primary hover:text-primary-hover active:text-primary-hover transition-colors"
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>Get the App</span>
                  </Link>
                </li>
                <li className="text-xs text-muted-text">
                  Available on Android
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright Notice */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-text text-center sm:text-left">
          <p>© {currentYear} Merostay. All rights reserved.</p>
          <p>Designed for mobile. Built for everyone.</p>
        </div>
      </div>
    </footer>
  );
}