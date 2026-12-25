import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GooglePlayButton } from "@/components/ui/GooglePlayButton";

export function SupportCTA() {
  return (
    <section className="bg-dark-navy py-12 sm:py-16 text-white">
      <div className="container-merostay">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
            Explore Merostay on Android
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
            Browse rooms, flats and hostels, check owner-supplied amenities and message owners directly inside the Android app.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <GooglePlayButton variant="primary" />
            <Link
              href="/about"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-600 px-6 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <span>About Merostay</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
