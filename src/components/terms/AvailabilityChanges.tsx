export function AvailabilityChanges() {
  return (
    <article id="availability-changes" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        8. Availability & Changes
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay may, at its discretion:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Update the application with new features, improvements, or fixes</li>
          <li>Modify, suspend, or discontinue any feature or functionality</li>
          <li>Temporarily make the service unavailable for maintenance or technical reasons</li>
          <li>Change the terms of this agreement with notice</li>
        </ul>
        <p className="pt-2">
          Merostay does not guarantee continuous, uninterrupted, or error-free access to the service. No uptime or availability commitments are made.
        </p>
      </div>
    </article>
  );
}