import Link from "next/link";

export function PropertyOwnerInformation() {
  return (
    <article id="property-owner-information" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        6. Property & Owner Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          This section applies to property owners who use the Merostay Android application to manage their listings.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Information Provided by Owners</h3>
          <p className="mb-3">
            To create and manage property listings, owners provide the following information:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Property details (type: room, flat, hostel)</li>
            <li>Location and address information</li>
            <li>Property images and photos</li>
            <li>Pricing and availability information</li>
            <li>Amenities and property features</li>
            <li>Owner profile information for listing contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Listing Management</h3>
          <p>
            Owners can edit, update, or remove their listings at any time through the application. Listing information is displayed to users browsing accommodation options on the platform.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Verification</h3>
          <p>
            Merostay may review listings for completeness and basic accuracy before publication. We do not currently operate a formal verification or certification program for property listings. Users are encouraged to conduct their own due diligence before committing to any rental agreement.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Owner Account Deletion</h3>
          <p>
            Owners can delete their account and all associated listings through the application. The website also provides guidance at the{" "}
            <Link href="/delete-account" className="text-primary font-medium hover:underline">
              Account Deletion
            </Link>{" "}
            page.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website does not provide owner registration, listing management, or property submission functionality.
          </p>
        </div>
      </div>
    </article>
  );
}