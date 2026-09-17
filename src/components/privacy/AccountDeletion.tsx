import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function AccountDeletion() {
  return (
    <article id="account-deletion" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        10. Account Deletion
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          You have the right to delete your Merostay account at any time. This section explains the process and what happens to your information.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">How to Delete Your Account</h3>
          <ol className="list-decimal list-inside space-y-1.5 mb-3">
            <li>Open the Merostay Android application.</li>
            <li>Go to Settings &rarr; Account &rarr; Delete Account.</li>
            <li>Follow the on-screen instructions to confirm deletion.</li>
            <li>For security, you may be asked to verify your identity via OTP sent to your registered email or phone number.</li>
          </ol>
          <p>
            The website also provides detailed guidance at the{" "}
            <Link href="/delete-account" className="text-primary font-medium hover:underline">
              Account Deletion
            </Link>{" "}
            page.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">What Happens When You Delete Your Account</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Your personal information (name, email, phone, profile photo) is permanently removed from our active systems.</li>
            <li>Your saved properties, preferences, and search history are deleted.</li>
            <li>If you are an owner, your listings are removed from the platform.</li>
            <li>Authentication credentials are destroyed.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Information Retained After Deletion</h3>
          <p>
            Certain information may be retained for a limited period after account deletion to comply with legal obligations, resolve disputes, prevent fraud, or enforce our terms. This retained information is stored securely with restricted access and is deleted when no longer required for these purposes.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Alternative Options</h3>
          <p className="mb-2">
            If you do not wish to permanently delete your account, you may also:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Temporarily deactivate your profile (contact support for assistance)</li>
            <li>Request a copy of your data before deletion (contact support)</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Questions</h3>
          <p>
            For questions about account deletion, visit the{" "}
            <Link href="/support" className="text-primary font-medium hover:underline">
              Support
            </Link>{" "}
            page or contact us at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary font-medium hover:underline">
              {SUPPORT_EMAIL}
            </a>.
          </p>
        </div>
      </div>
    </article>
  );
}