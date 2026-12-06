export function PropertyInteractions() {
  return (
    <article
      id="property-interactions"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        6. Property Information &amp; User Interactions
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay displays accommodation information submitted by property
          owners and provides direct in-app chat messaging between seekers and
          owners. Merostay does not guarantee:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Property condition, quality, safety, or suitability</li>
          <li>Owner or seeker conduct during offline viewings or tenancies</li>
          <li>Real-time availability or pricing accuracy</li>
          <li>Legal compliance or ownership status of third-party properties</li>
        </ul>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            User Evaluations &amp; Direct Agreements
          </h3>
          <p>
            Users should inspect properties directly and perform their own due
            diligence before signing any rental arrangement or paying rent.
            Merostay is not a party to any lease, tenancy, or rental payment
            between seekers and property owners.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            No Online Bookings, Visit Scheduling, or Payment Processing
          </h3>
          <p>
            Merostay enables accommodation discovery and direct in-app chat
            messaging only. The platform does not process online rent payments,
            security deposits, formal lease contracts, or automated booking and
            visit-request workflows.
          </p>
        </div>
      </div>
    </article>
  );
}
