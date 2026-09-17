import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function PrivacyChoices() {
  return (
    <article id="privacy-choices" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        12. Your Privacy Choices
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Depending on your location and applicable law, you may have certain rights regarding your personal information. The availability of these rights varies by jurisdiction.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Choices Available to All Users</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Account deletion:</strong> You can delete your account at any time through the Android application (Settings &rarr; Account &rarr; Delete Account) or by following the guidance on our{" "}
              <Link href="/delete-account" className="text-primary font-medium hover:underline">
                Account Deletion
              </Link>{" "}
              page.
            </li>
            <li>
              <strong>Device permissions:</strong> You can manage location and notification permissions at any time through your device settings (Settings &rarr; Apps &rarr; Merostay &rarr; Permissions).
            </li>
            <li>
              <strong>Profile information:</strong> You can update or remove your profile photo, display name, and preferences within the app.
            </li>
            <li>
              <strong>Contact support:</strong> You can contact us at{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary font-medium hover:underline">
                {SUPPORT_EMAIL}
              </a>{" "}
              regarding your personal information.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Jurisdiction-Specific Rights</h3>
          <p className="mb-2">
            Some jurisdictions (such as the European Economic Area under GDPR, or California under CCPA) provide additional rights, which may include:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Right to access your personal data</li>
            <li>Right to rectify inaccurate data</li>
            <li>Right to erasure (deletion)</li>
            <li>Right to data portability</li>
            <li>Right to restrict or object to certain processing</li>
            <li>Right to lodge a complaint with a supervisory authority</li>
          </ul>
          <p className="mt-2 text-xs text-muted-text">
            The applicability of these rights depends on your location and the specific legal framework. We are not able to provide legal advice regarding which rights apply to you.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Exercising Your Rights</h3>
          <p>
            To exercise any of these rights, please contact us at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary font-medium hover:underline">
              {SUPPORT_EMAIL}
            </a>. We will respond to your request in accordance with applicable law.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The website does not collect personal information or maintain user accounts, so there are no account-related privacy choices for the website.
          </p>
        </div>
      </div>
    </article>
  );
}