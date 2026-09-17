export function DataRetention() {
  return (
    <article id="data-retention" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        9. Data Retention
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          We retain information for as long as reasonably necessary to provide the relevant services, maintain accounts, meet legitimate operational needs, resolve disputes, enforce applicable terms, and comply with legal obligations.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Active Accounts</h3>
          <p>
            Information associated with active accounts is retained for the duration of the account&rsquo;s existence. This includes profile information, saved properties, preferences, and owner listings.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Deleted Accounts</h3>
          <p className="mb-2">
            When you delete your account, we begin the process of removing your personal information from our systems. Some information may be retained for a limited period after deletion to:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Comply with legal retention requirements (e.g., financial records)</li>
            <li>Resolve pending disputes or enforce terms</li>
            <li>Prevent fraud and abuse</li>
          </ul>
          <p className="mt-2">
            Retained data is stored securely and access is strictly limited.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Technical Data</h3>
          <p>
            Crash logs, performance data, and similar technical information are retained for a limited period necessary for debugging and improving application stability, after which they are automatically purged.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website Logs</h3>
          <p>
            Standard web server logs (IP addresses, browser information, request timestamps) are retained for a limited period for security and operational purposes, then automatically deleted.
          </p>
        </div>
      </div>
    </article>
  );
}