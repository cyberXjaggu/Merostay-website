export function HowWeUseInformation() {
  return (
    <article
      id="how-we-use"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        3. How We Use Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          We use personal information strictly to operate, secure, and support the
          Merostay platform. We do not sell personal information or use it for
          targeted advertising.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Android Application
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Creating, authenticating, and protecting user and owner accounts</li>
            <li>Enabling nearby discovery, search, filtering, and map pin display</li>
            <li>Publishing, displaying, and moderating property listings and images</li>
            <li>Delivering direct messages and chat image attachments between seekers and owners</li>
            <li>Sending transactional notifications (message alerts and listing review updates) via Firebase Cloud Messaging</li>
            <li>Reviewing voluntarily submitted owner verification requests when submitted</li>
            <li>Saving favorite properties and language/app preferences</li>
            <li>Detecting abuse, enforcing access controls, and responding to support requests</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Presenting public platform, legal, and support documentation</li>
            <li>
              Verifying account ownership and processing permanent self-service
              account deletion requests on <code>/delete-account</code>
            </li>
            <li>Directing users to the official Merostay app on Google Play</li>
          </ul>
        </div>
      </div>
    </article>
  );
}
