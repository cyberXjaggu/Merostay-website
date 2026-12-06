import Link from "next/link";

export function PrivacyIntroduction() {
  return (
    <article
      id="introduction"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        1. Introduction
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          This Privacy Policy explains how Merostay (&ldquo;we,&rdquo;
          &ldquo;our,&rdquo; or &ldquo;us&rdquo;) collects, uses, stores, and
          deletes personal information when you use our platform.
        </p>
        <p>Merostay consists of two primary components:</p>
        <ul className="list-disc list-inside space-y-2">
          <li>
            <strong>Merostay Android Application</strong> &mdash; the accommodation
            discovery and listing application where seekers explore rooms,
            flats, and hostels, chat directly with property owners, save
            favorites, and manage their profiles.
          </li>
          <li>
            <strong>Merostay Website</strong> &mdash; the public informational
            website providing product details, support contact resources,
            Privacy Policy, Terms &amp; Conditions, and the verified web{" "}
            <Link
              href="/delete-account"
              className="text-primary font-medium hover:underline"
            >
              Account Deletion
            </Link>{" "}
            portal.
          </li>
        </ul>
        <p>
          This policy applies to both the Android application and the public
          website. Merostay does not process online rent payments, bookings,
          visit scheduling requests, or property management dashboards on the
          public website.
        </p>
      </div>
    </article>
  );
}
