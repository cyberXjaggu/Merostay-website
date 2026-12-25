import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Compass, Home, ShieldCheck, Smartphone, LifeBuoy } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { GooglePlayButton } from "@/components/ui/GooglePlayButton";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Merostay helps students, professionals, families and property owners in Nepal connect through the Android app.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <MainLayout>
      <section className="hero-sky border-b border-border py-10 sm:py-14 lg:py-16">
        <div className="container-merostay">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
                <span>About Merostay</span>
              </div>

              <h1 className="mt-3 text-[34px] sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.04em] text-dark-navy text-balance">
                Making accommodation simpler in Nepal.
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-secondary-text max-w-xl">
                Merostay brings rooms, flats and hostels into one clear Android experience so seekers can compare places and owners can share listings without clutter.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GooglePlayButton variant="primary" />
                <Link
                  href="/support"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 text-sm sm:text-base font-semibold text-dark-navy hover:bg-secondary transition-colors"
                >
                  <LifeBuoy className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Contact Support</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none aspect-[4/3] w-full overflow-hidden rounded-[24px] border border-[#D6E4F7] bg-[#E8F0FC] shadow-[0_22px_56px_-22px_rgba(20,45,102,0.22)]">
                <Image
                  src="/images/about-living-room.jpg"
                  alt="Bright living room interior representing residential accommodation in Nepal"
                  fill
                  priority
                  fetchPriority="high"
                  loading="eager"
                  sizes="(max-width: 1024px) calc(100vw - 32px), 540px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="container-merostay">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <div className="rounded-2xl border border-border bg-secondary/70 p-6 sm:p-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary border border-[#D4E1F5]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-dark-navy">
                For renters and families
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-secondary-text">
                Students, professionals and families can explore rooms, flats and hostels by area and budget, inspect owner-supplied amenities and the map pin, save places and message owners directly in the Android app.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/70 p-6 sm:p-8">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-dark-navy text-white">
                <Home className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-bold text-dark-navy">
                For property owners
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-secondary-text">
                Owners use the Android app to upload photos, enter monthly rent, deposit and amenities, confirm the intended map pin and submit listings for review. Once published, enquiries and availability updates stay inside the app.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#D4E1F5] bg-primary-light/60 p-5 sm:p-6">
              <Smartphone className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm sm:text-[15px] leading-relaxed text-secondary-text">
                <h2 className="font-bold text-dark-navy mb-1">
                  Browse listings and message owners in the Android app.
                </h2>
                <p>
                  This website introduces Merostay, shares support and legal policies, and hosts the self-service{" "}
                  <Link href="/delete-account" className="font-semibold text-primary underline underline-offset-4">
                    account deletion portal
                  </Link>
                  . Live search, listings and owner chat are inside the Android app.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-2xl border border-border bg-white p-5 sm:p-6">
              <ShieldCheck className="h-5 w-5 text-[#00725D] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm sm:text-[15px] leading-relaxed text-secondary-text">
                <h2 className="font-bold text-dark-navy mb-1">
                  Clear expectations on listing review
                </h2>
                <p>
                  Property details, rent and amenities are supplied by owners. Merostay may review listings for completeness and offers optional owner identity checks, but does not guarantee a property&rsquo;s physical condition or legal title. Read our{" "}
                  <Link href="/terms#owner-property-listings" className="font-semibold text-primary underline underline-offset-4">
                    Terms &amp; Conditions
                  </Link>{" "}
                  for full details.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
