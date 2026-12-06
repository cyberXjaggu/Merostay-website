import Link from "next/link";

export function PropertyOwnerInformation() {
  return (
    <article
      id="property-owner-information"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        6. Property, Chat &amp; Optional Owner Verification
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Owner &amp; Property Listing Data
          </h3>
          <p className="mb-3">
            When property owners create or update listings in the Merostay Android
            application, we store:
          </p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Property category (room, flat, hostel), title, description, monthly rent, and amenities</li>
            <li>Property location coordinates and address description</li>
            <li>Property photographs (stored in standard and card-optimized variants)</li>
            <li>Owner profile name/contact details shown to prospective seekers</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Optional Owner Identity Verification (KYC)
          </h3>
          <p>
            Landlord identity verification is strictly optional. If an owner
            chooses to submit identity verification information (such as
            citizenship or PAN document details and uploaded images), those files
            are stored in private access-controlled storage (<code>verification-docs</code>),
            are never displayed publicly to seekers, are restricted to authorized
            platform moderation review, and are permanently deleted if you delete
            your account.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Direct Chat Messages &amp; Attachments
          </h3>
          <p>
            Messages and uploaded chat photos between seekers and owners are stored
            with conversation access restricted strictly to the participating users.
            If one user deletes their account while the other participant remains
            active, prior messages sent by the deleted user remain in the other
            user&rsquo;s inbox labeled <em>&ldquo;Deleted User&rdquo;</em> for
            conversation continuity; when both participants delete their accounts,
            the thread and chat attachments are permanently removed.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Listing &amp; Account Removal
          </h3>
          <p>
            Owners can edit or delete individual listings in the app or remove
            their entire account and associated media via{" "}
            <Link
              href="/delete-account"
              className="text-primary font-medium hover:underline"
            >
              Account Deletion
            </Link>
            .
          </p>
        </div>
      </div>
    </article>
  );
}
