export function InformationWeCollect() {
  return (
    <article id="information-we-collect" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        2. Information We Collect
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          The categories of information we collect depend on whether you are using the Merostay website or the Android application.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website is a static informational site. We do not collect personal information through the website beyond standard web server logs that may include IP addresses and browser information generated automatically when you visit any website. The website does not use cookies for tracking, does not have user accounts, and does not process property searches or bookings.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Android Application</h3>
          <p className="mb-4">
            The Merostay Android application collects information necessary to provide the accommodation discovery experience. The specific categories include:
          </p>

          <h4 className="font-semibold text-dark-navy mb-1.5">Account Information</h4>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>Email address</li>
            <li>Phone number (if provided for verification)</li>
            <li>Name or display name</li>
            <li>Authentication credentials (securely hashed)</li>
          </ul>

          <h4 className="font-semibold text-dark-navy mb-1.5">Profile Information</h4>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>Profile photo (if uploaded)</li>
            <li>User preferences and saved properties</li>
          </ul>

          <h4 className="font-semibold text-dark-navy mb-1.5">Owner / Property Information</h4>
          <p className="mb-2">
            If you register as a property owner, we collect information required to create and manage property listings:
          </p>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>Property details (type: room, flat, hostel)</li>
            <li>Location and address information</li>
            <li>Property images</li>
            <li>Pricing and availability information</li>
            <li>Owner profile information</li>
          </ul>

          <h4 className="font-semibold text-dark-navy mb-1.5">Location Information</h4>
          <p className="mb-4">
            The Merostay Android application may request approximate location permission to help users discover relevant accommodation options nearby. Location access is optional; if you deny the permission, you can still use the app and manually search for locations. We do not continuously track your precise GPS location in the background.
          </p>

          <h4 className="font-semibold text-dark-navy mb-1.5">Device and Technical Information</h4>
          <p>
            As with any mobile application, certain technical information is generated automatically during use. This may include device model, operating system version, app version, and crash logs or performance data necessary for maintaining application stability.
          </p>
        </div>
      </div>
    </article>
  );
}