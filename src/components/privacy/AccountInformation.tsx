import Link from "next/link";

export function AccountInformation() {
  return (
    <article
      id="account-information"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        5. Account Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          User accounts in the Merostay Android application allow seekers and
          property owners to manage profiles, saved places, listings, messages,
          and push notifications.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Information Associated With Your Account
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong>Email address</strong> &mdash; used for sign-up confirmation, sign-in, password recovery, and web deletion verification</li>
            <li><strong>Phone number</strong> &mdash; used when signing in via Phone OTP or as profile/listing contact information</li>
            <li><strong>Name &amp; profile photo</strong> &mdash; displayed in your profile and in owner/seeker chats</li>
            <li><strong>Authentication tokens &amp; passwords</strong> &mdash; passwords are cryptographically hashed by Supabase Auth; sessions use short-lived access tokens stored securely on-device</li>
            <li><strong>Push device tokens</strong> &mdash; active Firebase Cloud Messaging tokens associated with signed-in devices, marked inactive on logout</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Account Deletion Access
          </h3>
          <p>
            You can permanently delete your account inside the app under{" "}
            <strong>Profile &rarr; Privacy &amp; Security &rarr; Delete Account</strong>
            , or without reinstalling the app via the web portal at{" "}
            <Link
              href="/delete-account"
              className="text-primary font-medium hover:underline"
            >
              /delete-account
            </Link>
            .
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The website does not maintain ongoing user dashboards, browser cookies,
            or login sessions; credentials submitted on <code>/delete-account</code>{" "}
            are used strictly once on the server to verify ownership and invoke
            deletion.
          </p>
        </div>
      </div>
    </article>
  );
}
