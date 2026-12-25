import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Check, LifeBuoy, Smartphone, MapPin } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { GooglePlayButton } from "@/components/ui/GooglePlayButton";
import { QrInstallDialog } from "@/components/ui/QrInstallDialog";
import { getValidatedPlayStore } from "@/lib/play-store";
import { generateQrSvgData } from "@/lib/qr";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Get the Android App",
  description:
    "Install the official Merostay Android app from Google Play to explore rooms, flats and hostels across Nepal or submit your property listing.",
  alternates: {
    canonical: `${SITE_URL}/download`,
  },
};

const installSteps = [
  {
    number: "01",
    title: "Open Google Play",
    description:
      "Tap Get it on Google Play (or scan the QR code on desktop) and check compatibility for your Android device.",
  },
  {
    number: "02",
    title: "Sign in inside the app",
    description:
      "Create an account or sign in to save places, message property owners or switch to the owner flow to list a property.",
  },
  {
    number: "03",
    title: "Trouble installing?",
    description:
      "Check your internet connection and free storage on your phone, then try Google Play again or contact Merostay Support.",
  },
] as const;

export default function DownloadPage() {
  const playStore = getValidatedPlayStore();
  const qrData =
    playStore.isValid && playStore.href
      ? generateQrSvgData(playStore.href)
      : null;

  return (
    <MainLayout>
      <section className="hero-sky border-b border-border py-10 sm:py-14 lg:py-16">
        <div className="container-merostay">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4E1F5] bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Official Android app</span>
              </div>

              <h1 className="mt-4 text-[34px] sm:text-5xl font-extrabold leading-[1.08] tracking-[-0.04em] text-dark-navy text-balance">
                Get Merostay on <span className="text-primary">Android.</span>
              </h1>

              <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-secondary-text">
                Browse rooms, flats and hostels across Nepal, compare monthly rent and owner-supplied amenities, confirm map locations and message owners directly in the app.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <GooglePlayButton variant="badge" />
                {playStore.isValid && playStore.href && qrData && (
                  <QrInstallDialog playUrl={playStore.href} qrData={qrData} />
                )}
              </div>

              <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#D4E1F5] pt-5 text-sm font-medium text-secondary-text">
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#00725D] shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>Check your device on Google Play</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#00725D] shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>Free download</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#00725D] shrink-0" strokeWidth={2.5} aria-hidden="true" />
                  <span>Android only (no iOS app announced)</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md rounded-[24px] border border-[#D6E4F7] bg-white p-2.5 shadow-[0_22px_56px_-22px_rgba(20,45,102,0.22)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#E8F0FC]">
                  <Image
                    src="/images/hero-bedroom.jpg"
                    alt="Example accommodation photo illustrating listings inside the Merostay Android app"
                    fill
                    priority
                    fetchPriority="high"
                    loading="eager"
                    sizes="(max-width: 1024px) calc(100vw - 48px), 420px"
                    className="object-cover"
                    style={{ objectPosition: "50% 60%" }}
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-dark-navy shadow-xs">
                    <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                    <span>Example preview</span>
                  </span>
                </div>
                <div className="px-3.5 py-4">
                  <h2 className="text-lg font-bold tracking-[-0.02em] text-dark-navy">
                    Inside the Android app
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-secondary-text">
                    <MapPin className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <span>Compare rent, map pin &amp; owner-listed amenities</span>
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-text">
                    Approved in-app screenshots are being prepared. Photo shown is an illustrative example, not a live listing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="install-steps" className="scroll-mt-24 bg-white py-12 sm:py-16">
        <div className="container-merostay">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
            <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
            <span>Install guide</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-dark-navy">
            Three steps to get started
          </h2>

          <ol className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-10">
            {installSteps.map((step) => (
              <li
                key={step.number}
                className="relative border-t-2 border-[#DFE9FA] pt-4 sm:pt-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[2px] left-0 h-[2px] w-9 bg-primary"
                />
                <h3 className="text-lg sm:text-xl font-bold text-dark-navy">
                  <span className="mr-2.5 text-sm font-bold text-primary tabular-nums">
                    {step.number}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-secondary-text">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-secondary p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <h3 className="text-base font-bold text-dark-navy">
                Need help installing or signing in?
              </h3>
              <p className="mt-1 text-sm text-secondary-text">
                Visit Support for troubleshooting tips or contact our team directly. Never share your password or verification codes.
              </p>
            </div>
            <Link
              href="/support"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 text-sm font-semibold text-dark-navy hover:bg-muted transition-colors"
            >
              <LifeBuoy className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Visit Support</span>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
