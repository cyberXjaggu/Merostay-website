export function ThirdPartyServices() {
  return (
    <article id="third-party-services" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        8. Service Providers & Third Parties
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          We work with service providers to operate the Merostay platform. These providers process information on our behalf and are contractually obligated to protect it.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Categories of Service Providers</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li><strong>Cloud hosting and infrastructure</strong> &mdash; for hosting the application backend, database, and static assets</li>
            <li><strong>Authentication infrastructure</strong> &mdash; for secure user authentication and session management</li>
            <li><strong>Database and storage services</strong> &mdash; for storing application data</li>
            <li><strong>Notification services</strong> &mdash; for delivering push notifications within the Android app (if enabled by the user)</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">What We Do Not Do</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>We do not sell your personal information to third parties.</li>
            <li>We do not use advertising SDKs or share data with advertising networks.</li>
            <li>We do not use third-party analytics platforms that track users across other apps or websites.</li>
            <li>We do not integrate social media login or sharing that would transmit data to social platforms.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Legal Disclosure</h3>
          <p>
            We may disclose information when required by law, regulation, legal process, or governmental request. We may also disclose information to protect our rights, prevent fraud, or enforce our terms of service.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website is hosted on a cloud platform (Vercel). No personal information is collected or processed through the website beyond standard server logs.
          </p>
        </div>
      </div>
    </article>
  );
}