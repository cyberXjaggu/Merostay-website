import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function PrivacyChoices() {
  return (
    <article
      id="privacy-choices"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        12. Your Privacy Rights &amp; Choices
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          You remain in control of your personal information across the Merostay
          platform:
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Controls Available to All Users
          </h3>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Permanent Account Deletion:</strong> Delete your account at
              any time via the{" "}
              <Link
                href="/delete-account"
                className="text-primary font-medium hover:underline"
              >
                web deletion portal
              </Link>{" "}
              or in the app under{" "}
              <strong>Profile &rarr; Privacy &amp; Security &rarr; Delete Account</strong>
              .
            </li>
            <li>
              <strong>Device Permissions:</strong> Manage optional Location,
              Camera, Photos, and Notification permissions anytime under Android
              Settings &rarr; Apps &rarr; Merostay &rarr; Permissions.
            </li>
            <li>
              <strong>Profile &amp; Listing Updates:</strong> Edit your profile
              photo, display name, listings, or notification preferences directly
              inside the app.
            </li>
            <li>
              <strong>Data Access or Corrections:</strong> Contact{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-primary font-medium hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>{" "}
              to request access, correction, or assistance regarding your data.
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
}
