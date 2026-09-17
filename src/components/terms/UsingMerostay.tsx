export function UsingMerostay() {
  return (
    <article id="using-merostay" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        2. Using Merostay
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Merostay provides an accommodation discovery platform through its Android application. The website serves as an informational resource about the platform.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">What Users May Do</h3>
          <p className="mb-2">Users may use the Merostay Android application to:</p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Explore accommodation information (rooms, flats, hostels)</li>
            <li>View property and listing details</li>
            <li>Save properties and preferences</li>
            <li>Manage their account settings</li>
            <li>Contact Merostay Support for assistance</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">What Owners May Do</h3>
          <p className="mb-2">Property owners may use the Merostay Android application to:</p>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Maintain their owner profile</li>
            <li>Create, edit, and manage property listings</li>
            <li>Provide property information (type, location, images, pricing, amenities)</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">No Guarantees</h3>
          <p>
            Merostay does not guarantee the availability, pricing, condition, safety, suitability, or accuracy of any accommodation listing. Property information is provided by owners or other sources. Users should independently evaluate information before making any decisions.
          </p>
        </div>
      </div>
    </article>
  );
}