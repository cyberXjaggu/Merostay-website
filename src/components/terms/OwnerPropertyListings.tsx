export function OwnerPropertyListings() {
  return (
    <article id="owner-property-listings" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        4. Owner & Property Listings
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Property owners may use the Merostay Android application to create and manage accommodation listings.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Listing Information</h3>
          <p className="mb-2">Owners may provide the following information for their listings:</p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Accommodation type (room, flat, hostel)</li>
            <li>Property details and description</li>
            <li>Location and address information</li>
            <li>Images and photos</li>
            <li>Pricing and availability information</li>
            <li>Amenities and property features</li>
            <li>Owner profile information for listing contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Owner Responsibilities</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Provide accurate and complete information for each listing</li>
            <li>Ensure listings comply with applicable laws and regulations</li>
            <li>Update listings promptly when information changes</li>
            <li>Remove listings that are no longer available</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Optional Verification &amp; Review Disclaimers</h3>
          <p>
            Merostay may review listings for basic completeness before publication and allows owners to optionally submit identity verification details. However, platform review or badges do not guarantee the legal title, physical condition, or ongoing compliance of any property. Users are encouraged to inspect accommodations directly and conduct their own due diligence before committing to any rental agreement.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Listing Management</h3>
          <p>
            Owners can edit, update, or remove their listings at any time through the application. Merostay may remove listings that violate these Terms or applicable policies.
          </p>
        </div>
      </div>
    </article>
  );
}