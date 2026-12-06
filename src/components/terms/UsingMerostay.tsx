export function UsingMerostay() {
  return (
    <article
      id="using-merostay"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        2. Using Merostay
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay provides an accommodation discovery, listing, and direct
          messaging platform through its Android application. The public
          website provides platform information, legal notices, support
          resources, and self-service account deletion verification.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            What Users May Do
          </h3>
          <p className="mb-2">Users may use the Merostay Android application to:</p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Explore accommodation listings (rooms, flats, and hostels)</li>
            <li>Search, filter, and inspect property details and photos</li>
            <li>Contact property owners directly via in-app messaging</li>
            <li>Save favorite listings and manage profile and notification preferences</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            What Owners May Do
          </h3>
          <p className="mb-2">Property owners may use the Merostay Android application to:</p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Maintain an owner profile and optionally submit identity verification</li>
            <li>Create, edit, and manage property listings, photos, pricing, and availability</li>
            <li>Respond to prospective seekers through in-app chat messaging</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            No Guarantees
          </h3>
          <p>
            Merostay does not guarantee the availability, pricing, condition,
            safety, suitability, or accuracy of any accommodation listing.
            Listing information is provided by property owners, and users should
            independently verify properties before making rental commitments.
          </p>
        </div>
      </div>
    </article>
  );
}
