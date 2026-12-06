import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function AccountDeletion() {
  return (
    <article
      id="account-deletion"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        10. Account Deletion
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          You can permanently delete your Merostay account at any time either
          directly inside the Android app or through our public web portal
          without needing to reinstall the app.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Ways to Delete Your Account
          </h3>
          <ol className="list-decimal list-inside space-y-1.5 mb-3">
            <li>
              <strong>Via Web Portal (No App Required):</strong> Visit our{" "}
              <Link
                href="/delete-account"
                className="text-primary font-medium hover:underline"
              >
                Account Deletion Portal
              </Link>
              , verify ownership using your registered email and current
              password, type the confirmation phrase, and submit for immediate
              account removal.
            </li>
            <li>
              <strong>Inside the Merostay Android App:</strong> Open{" "}
              <strong>Profile &rarr; Privacy &amp; Security &rarr; Delete Account</strong>
              , confirm your password (or Phone OTP session), and confirm
              permanent deletion.
            </li>
            <li>
              <strong>Phone-Only / Support-Assisted Requests:</strong> If you
              registered solely using Phone OTP and no longer have the app
              installed, email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-primary font-medium hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              with your registered phone number.
            </li>
          </ol>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Impact of Account Deletion
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Your profile, authentication identity, favorites, push tokens, listings, property photos, and optional KYC files are permanently removed.</li>
            <li>Shared threads stay anonymized as <em>&ldquo;Deleted User&rdquo;</em> for the remaining active participant, or are deleted entirely once both accounts are deleted.</li>
            <li>Deletion is permanent and cannot be reversed.</li>
          </ul>
        </div>
      </div>
    </article>
  );
}
