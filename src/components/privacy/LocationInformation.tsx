export function LocationInformation() {
  return (
    <article id="location-information" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        4. Location Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          The Merostay Android application may request approximate location permission (ACCESS_COARSE_LOCATION) to help you discover accommodation options near your current area.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">How Location Is Used</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>To suggest nearby accommodation options when you open the app</li>
            <li>To pre-fill location-based search fields</li>
            <li>To show distances to properties where applicable</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Your Control</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Location access is optional. You can use the full app functionality without granting location permission.</li>
            <li>If you deny location permission, you can manually search for any location using the search bar.</li>
            <li>You can change the location permission at any time through your device settings (Settings &rarr; Apps &rarr; Merostay &rarr; Permissions &rarr; Location).</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">What We Do Not Do</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>We do not continuously track your precise GPS location in the background.</li>
            <li>We do not store a history of your location movements.</li>
            <li>We do not share your location with third parties for advertising or analytics.</li>
            <li>We do not use location for any purpose other than helping you discover nearby accommodation.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>
            The Merostay website does not request or use your location.
          </p>
        </div>
      </div>
    </article>
  );
}