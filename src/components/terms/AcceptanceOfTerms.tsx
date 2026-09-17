import Link from "next/link";

export function AcceptanceOfTerms() {
  return (
    <article id="acceptance-of-terms" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        1. Acceptance of Terms
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          By using the Merostay website or Android application, you agree to these Terms of Service and the policies referenced in them, including the{" "}
          <Link href="/privacy" className="text-primary font-medium hover:underline">
            Privacy Policy
          </Link>.
        </p>
        <p>
          If you do not agree to these terms, you should not use Merostay.
        </p>
        <p>
          These terms apply to all visitors, users, owners, and others who access or use the service.
        </p>
      </div>
    </article>
  );
}