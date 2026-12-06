export function StorageSecurity() {
  return (
    <article
      id="storage-security"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        7. How Information Is Stored and Protected
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Database, Storage &amp; Encryption
          </h3>
          <p>
            Application data is stored on Supabase PostgreSQL and private/public
            object storage buckets protected by PostgreSQL Row-Level Security (RLS)
            policies. All traffic between the Android app, the website, and
            backend APIs uses HTTPS/TLS encryption in transit, and infrastructure
            providers support encryption at rest.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Authentication &amp; Least-Privilege Safeguards
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Passwords are hashed securely by Supabase Auth and never stored or transmitted in plaintext logs.</li>
            <li>Sensitive private records (such as optional verification documents and chat attachments) require authenticated ownership or conversation membership checks via RLS.</li>
            <li>Self-service deletion via <code>/delete-account</code> requires fresh credential verification, uses zero administrative service-role keys in browser code, and enforces rate limiting.</li>
            <li>Administrative review operations require authenticated administrator privileges and multi-factor authentication (TOTP).</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Security Limitations
          </h3>
          <p>
            While we apply strong technical and access controls, no online service
            or transmission method can guarantee absolute security. We encourage
            users to protect their device lock screen and keep passwords unique.
          </p>
        </div>
      </div>
    </article>
  );
}
