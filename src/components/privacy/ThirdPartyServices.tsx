export function ThirdPartyServices() {
  return (
    <article
      id="third-party-services"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        8. Service Providers &amp; Third Parties
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay relies on trusted infrastructure providers to run the mobile
          application and public website. We share only the minimum data
          necessary for these services to operate:
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Infrastructure &amp; SDK Providers
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>
              <strong>Supabase</strong> &mdash; authentication, PostgreSQL
              database, real-time messaging, object storage (profiles, listings,
              chat attachments, optional verification files), and serverless Edge
              Functions (such as automated account deletion)
            </li>
            <li>
              <strong>Google Firebase Cloud Messaging (FCM)</strong> &mdash;
              delivering push notifications to registered Android device tokens
              for incoming messages and property status updates
            </li>
            <li>
              <strong>Google Maps Platform</strong> &mdash; displaying interactive
              maps and property pin locations within the Android application
            </li>
            <li>
              <strong>OpenStreetMap Nominatim</strong> &mdash; optional place
              name search and coordinate address geocoding when choosing a
              listing or discovery location
            </li>
            <li>
              <strong>Vercel</strong> &mdash; hosting the public Merostay website
              and executing the server-side web deletion request handler over HTTPS
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            What We Do Not Do
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>We do not sell personal data to third parties or data brokers.</li>
            <li>We do not include third-party advertising SDKs or display ad tracking.</li>
            <li>We do not track you across unrelated apps or websites.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Legal Disclosures
          </h3>
          <p>
            We may disclose information where required by valid legal process,
            applicable law, or to protect platform users and prevent fraud or
            security abuse.
          </p>
        </div>
      </div>
    </article>
  );
}
