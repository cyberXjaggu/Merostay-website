import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LifeBuoy, Smartphone } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found on Merostay.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <MainLayout>
      <section className="hero-sky min-h-[65vh] flex items-center justify-center py-16 sm:py-24">
        <div className="container-merostay text-center max-w-xl mx-auto">
          <p className="inline-flex items-center rounded-full bg-white border border-border px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-primary mb-5">
            Error 404
          </p>

          <h1 className="text-6xl sm:text-7xl font-extrabold tracking-[-0.05em] text-dark-navy mb-3">
            Page not found
          </h1>

          <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-8">
            We could not find that address. It may have moved, or the link might be incomplete.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm sm:text-base font-semibold text-white hover:bg-primary-hover transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to home</span>
            </Link>
            <Link
              href="/download"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 text-sm sm:text-base font-semibold text-dark-navy hover:bg-secondary transition-colors"
            >
              <Smartphone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Get the app</span>
            </Link>
            <Link
              href="/support"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 text-sm sm:text-base font-semibold text-dark-navy hover:bg-secondary transition-colors"
            >
              <LifeBuoy className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Support</span>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
