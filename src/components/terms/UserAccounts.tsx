import Link from "next/link";

export function UserAccounts() {
  return (
    <article id="user-accounts" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        3. User Accounts
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Certain features of the Merostay Android application require an account.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Your Responsibilities</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Provide accurate and complete information when creating your account</li>
            <li>Keep your account credentials secure and confidential</li>
            <li>Use your account only for your own personal, lawful purposes</li>
            <li>Notify Merostay Support promptly if you believe your account has been accessed without authorization</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Account Security</h3>
          <p>
            You are responsible for all activity that occurs under your account. Merostay uses reasonable measures to protect account information, but you should also use strong passwords and enable device-level security features.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Account Deletion</h3>
          <p>
            You may delete your account at any time through the Merostay Android application. For instructions, see the{" "}
            <Link href="/delete-account" className="text-primary font-medium hover:underline">
              Account Deletion
            </Link>{" "}
            page.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website does not provide user accounts, login functionality, or account management features.
          </p>
        </div>
      </div>
    </article>
  );
}