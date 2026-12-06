export function Disclaimer() {
  return (
    <article
      id="disclaimer"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        10. Disclaimer &amp; Limitation of Liability
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay provides an accommodation discovery service on an
          &ldquo;as-available&rdquo; basis. To the fullest extent permitted by
          applicable law:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Merostay does not guarantee that every listing is accurate, complete, or up to date</li>
          <li>Merostay does not guarantee that any property meets a user&rsquo;s individual requirements</li>
          <li>Merostay does not guarantee uninterrupted, error-free availability of third-party network services</li>
        </ul>
        <p>
          Nothing in these Terms limits or excludes consumer rights or
          liabilities that cannot lawfully be excluded under applicable law.
        </p>
      </div>
    </article>
  );
}
