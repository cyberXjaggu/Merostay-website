import { PRIVACY_POLICY_LAST_UPDATED } from "@/lib/constants";

export function PolicyChanges() {
  return (
    <article id="policy-changes" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        13. Changes to This Privacy Policy
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices, the law, or the Merostay platform.
        </p>
        <p>
          When we make material changes, we will update the &ldquo;Last updated&rdquo; date at the top of this page. The current version of the policy is always available at this URL.
        </p>
        <p>
          Current version effective: <strong className="text-dark-navy">{PRIVACY_POLICY_LAST_UPDATED}</strong>
        </p>
        <p>
          We encourage you to review this page periodically to stay informed about how we handle your information.
        </p>
      </div>
    </article>
  );
}