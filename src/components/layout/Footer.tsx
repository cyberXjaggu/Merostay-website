import Link from "next/link";
import { Logo } from "@/components/branding/Logo";
import { FOOTER_LINKS } from "@/lib/constants";
import { getValidatedPlayStore } from "@/lib/play-store";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const playStore = getValidatedPlayStore();

  return (
    <footer className="bg-[#F3F7FD] border-t border-[#E1E8F4]" role="contentinfo">
      <div className="container-merostay py-7 sm:py-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="inline-flex min-h-[44px] w-fit items-center rounded-lg -ml-1 px-1"
            >
              <Logo size="sm" />
            </Link>
            <p className="text-sm text-secondary-text">
              Rooms, flats and hostels in Nepal · Android app on{" "}
              {playStore.isValid && playStore.href ? (
                <a
                  href={playStore.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary hover:underline underline-offset-4"
                >
                  Google Play
                </a>
              ) : (
                <span>Google Play</span>
              )}
              .
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-0.5 text-[13.5px] sm:text-sm font-medium text-secondary-text">
              {[...FOOTER_LINKS.explore, ...FOOTER_LINKS.legal].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-5 pt-4 border-t border-[#DCE4F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs text-muted-text">
          <p>© {currentYear} Merostay. All rights reserved.</p>
          <p>Listing examples on the homepage are fictional previews.</p>
        </div>
      </div>
    </footer>
  );
}
