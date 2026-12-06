import Link from "next/link";

export function DataRetention() {
  return (
    <article
      id="data-retention"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        9. Data Retention &amp; Backups
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Active Accounts
          </h3>
          <p>
            Your profile, authentication account, property listings, favorites,
            chat messages, and optional verification submissions remain stored
            while your account stays active or until you remove specific items.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Upon Account Deletion
          </h3>
          <p className="mb-2">
            Deleting your account inside the app or via{" "}
            <Link
              href="/delete-account"
              className="text-primary font-medium hover:underline"
            >
              /delete-account
            </Link>{" "}
            executes immediate removal:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Authentication credentials, profile details, favorites, device push tokens, property listings, property media, and optional verification documents are deleted immediately (with any transient storage errors queued for automatic background cleanup recovery).</li>
            <li>Shared messages visible to another active chat participant remain anonymized as <em>&ldquo;Deleted User&rdquo;</em>; threads where all participants have deleted their accounts are permanently erased.</li>
            <li>Anonymized security and compliance audit logs (containing no email addresses, phone numbers, names, or ID numbers) are retained for up to 365 days before scheduled purging.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Backups &amp; Server Logs
          </h3>
          <p>
            Encrypted database backups and standard web hosting server logs may
            temporarily hold snapshots for operational disaster recovery and
            security troubleshooting until rotated or purged according to system
            retention windows. Backup snapshots are isolated and not restored to
            re-enable deleted accounts.
          </p>
        </div>
      </div>
    </article>
  );
}
