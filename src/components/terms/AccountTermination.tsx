import Link from "next/link";

export function AccountTermination() {
  return (
    <article id="account-termination" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        9. Account Suspension or Termination
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay may restrict, suspend, or terminate your account or access to the service if:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>You violate these Terms of Service</li>
          <li>Unlawful activity is suspected</li>
          <li>Security of the platform or other users is threatened</li>
          <li>Abusive or harassing behavior occurs</li>
          <li>Required by applicable law or legal process</li>
        </ul>
        <p className="pt-2">
          You may also delete your own account at any time through the Merostay Android application. See the{" "}
          <Link href="/delete-account" className="text-primary font-medium hover:underline">
            Account Deletion
          </Link>{" "}
          page for instructions.
        </p>
      </div>
    </article>
  );
}