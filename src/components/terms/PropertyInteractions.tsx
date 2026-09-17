export function PropertyInteractions() {
  return (
    <article id="property-interactions" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        6. Property Information & Third-Party Interactions
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay displays accommodation information provided by property owners. Merostay does not guarantee:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Property condition, quality, or suitability</li>
          <li>Landlord or owner conduct</li>
          <li>Availability or pricing accuracy</li>
          <li>Legal status or compliance of any property</li>
        </ul>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">User Evaluations</h3>
          <p>
            Users should independently evaluate all property information, visit properties if possible, and conduct their own due diligence before making any commitments.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Third-Party Interactions</h3>
          <p>
            Interactions between users and property owners that occur outside features provided by Merostay are solely between the relevant parties. Merostay is not a party to any rental agreement, lease, or other arrangement.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">No Booking or Visiting Features</h3>
          <p>
            Merostay does not currently provide booking requests, visiting requests, payment processing, or messaging between users and owners through the platform.
          </p>
        </div>
      </div>
    </article>
  );
}