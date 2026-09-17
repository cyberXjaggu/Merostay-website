import Link from "next/link";
import { LogoIcon } from "@/components/branding/Logo";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/delete-account", label: "Account Deletion" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200" role="contentinfo">
      <div className="container-merostay py-8 sm:py-10">
        {/* Top Row: Brand + Tagline */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-8 border-b border-slate-100">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
            aria-label="Merostay Home"
          >
            <LogoIcon size="md" variant="default" />
            <span className="font-bold text-xl text-dark-navy tracking-tight">
              Merostay
            </span>
          </Link>
          <p className="text-sm text-secondary-text">
            A better place awaits.
          </p>
        </div>

        {/* Navigation Links Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-secondary-text hover:text-primary transition-colors duration-150 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="text-center text-xs text-muted-text">
          <p>© {currentYear} Merostay. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}