import Link from "next/link";

export function UserAccounts() {
  return (
    <article
      id="user-accounts"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        3. User Accounts
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Account features such as saving favorites, messaging owners, and
          creating property listings require signing in through the Merostay
          Android application.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Your Responsibilities
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Provide accurate information when registering and managing your profile</li>
            <li>Keep your login credentials confidential and secure</li>
            <li>Use your account only for lawful personal or property-listing purposes</li>
            <li>Notify Merostay Support promptly if you suspect unauthorized account access</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Account Security
          </h3>
          <p>
            You are responsible for activity conducted through your account.
            We recommend using a strong, unique password and enabling device-level
            security protections.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Account Deletion
          </h3>
          <p>
            You may permanently delete your account at any time inside the app
            under <strong>Profile &rarr; Privacy &amp; Security &rarr; Delete Account</strong>,
            or without reinstalling the app via our verified{" "}
            <Link
              href="/delete-account"
              className="text-primary font-medium hover:underline"
            >
              Account Deletion
            </Link>{" "}
            portal.
          </p>
        </div>
      </div>
    </article>
  );
}
