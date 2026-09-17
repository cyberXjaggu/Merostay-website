export function Disclaimer() {
  return (
    <article id="disclaimer" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        10. Disclaimer & Limitation of Liability
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay provides an accommodation discovery service. To the fullest extent permitted by applicable law:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Merostay does not guarantee that every listing is accurate, complete, or up to date</li>
          <li>Merostay does not guarantee that any property is suitable for a user&rsquo;s needs</li>
          <li>Merostay does not guarantee that property conditions will meet user expectations</li>
          <li>Merostay does not guarantee that information will remain unchanged</li>
          <li>Merostay does not guarantee continuous or uninterrupted service availability</li>
        </ul>
        <p>
          This disclaimer does not limit rights that users may have under applicable law. Merostay accepts responsibility for losses caused by its negligence, fraud, or willful misconduct where such liability cannot be excluded by law.
        </p>
        <p className="text-xs text-muted-text pt-2 border-t border-slate-100">
          <em>This section should receive manual legal review before publication.</em>
        </p>
      </div>
    </article>
  );
}