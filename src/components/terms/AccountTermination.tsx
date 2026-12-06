import Link from "next/link";

export function AccountTermination() {
  return (
    <article
      id="account-termination"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        9. Account Suspension or Termination
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay may restrict, suspend, or terminate your account or access to
          the service if:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>You violate these Terms of Service</li>
          <li>Unlawful activity, fraud, or listing impersonation is detected</li>
          <li>Security of the platform or other users is threatened</li>
          <li>Abusive, threatening, or harassing behavior occurs in chats or listings</li>
          <li>Required by applicable law or lawful request</li>
        </ul>
        <p className="pt-2">
          You may permanently delete your account at any time inside the app (
          <strong>Profile &rarr; Privacy &amp; Security &rarr; Delete Account</strong>)
          or via our verified{" "}
          <Link
            href="/delete-account"
            className="text-primary font-medium hover:underline"
          >
            Account Deletion
          </Link>{" "}
          portal.
        </p>
      </div>
    </article>
  );
}
