export function StorageSecurity() {
  return (
    <article id="storage-security" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        7. How Information Is Stored and Protected
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Data Storage</h3>
          <p>
            Information is stored using cloud infrastructure operated by reputable service providers. Data is stored in regions appropriate for the services we provide. We use database systems and storage services that support encryption at rest.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Transmission Security</h3>
          <p>
            All communication between the Android application, the website, and our backend services is encrypted using HTTPS/TLS.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Access Controls</h3>
          <p>
            We implement access controls to limit who can access personal information. Only authorized personnel with a legitimate need can access user data, and access is logged and monitored.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Authentication Protections</h3>
          <p>
            User authentication uses industry-standard practices. Passwords are securely hashed using modern cryptographic algorithms before storage. We do not store passwords in plaintext.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">No Absolute Guarantees</h3>
          <p>
            While we implement reasonable technical and organizational measures designed to protect information against unauthorized access, alteration, disclosure, or destruction, no method of transmission over the Internet or electronic storage is 100% secure. We cannot guarantee absolute security of information.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website is a static site served over HTTPS. It does not process, store, or transmit personal information beyond standard server logs.
          </p>
        </div>
      </div>
    </article>
  );
}