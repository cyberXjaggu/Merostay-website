import { TERMS_LAST_UPDATED } from "@/lib/constants";

export function TermsChanges() {
  return (
    <article id="terms-changes" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        11. Changes to These Terms
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay may update these Terms of Service from time to time to reflect changes in the platform, legal requirements, or operational practices.
        </p>
        <p>
          When material changes are made, the &ldquo;Last updated&rdquo; date at the top of this page will be revised. The current version is always available at this URL.
        </p>
        <p>
          Current version effective: <strong className="text-dark-navy">{TERMS_LAST_UPDATED}</strong>
        </p>
        <p>
          Continued use of Merostay after changes become effective constitutes acceptance of the updated terms.
        </p>
      </div>
    </article>
  );
}