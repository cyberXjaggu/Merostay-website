import Link from "next/link";

export function AccountInformation() {
  return (
    <article id="account-information" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        5. Account Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          This section applies to the Merostay Android application, which provides user accounts.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Information Associated With Your Account</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Email address &mdash; used for account creation, verification, and communication</li>
            <li>Phone number &mdash; used for verification if you choose phone-based sign-in</li>
            <li>Name or display name &mdash; shown on your profile and in owner interactions</li>
            <li>Authentication credentials &mdash; securely hashed; we do not store passwords in plaintext</li>
            <li>Profile photo &mdash; if you choose to upload one</li>
            <li>Saved properties and preferences &mdash; to personalize your experience</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Account Security</h3>
          <p>
            We use reasonable measures to protect your account information. Authentication tokens are used to maintain your session securely. We recommend using a strong, unique password and enabling any available device-level security (biometrics, screen lock).
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Account Deletion</h3>
          <p>
            You can delete your account at any time through the Android application (Settings &rarr; Account &rarr; Delete Account). The website also provides guidance at the{" "}
            <Link href="/delete-account" className="text-primary font-medium hover:underline">
              Account Deletion
            </Link>{" "}
            page. Deleting your account permanently removes your personal information from our systems, subject to legal retention requirements described in the Data Retention section below.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website does not have user accounts, login functionality, or account management features.
          </p>
        </div>
      </div>
    </article>
  );
}