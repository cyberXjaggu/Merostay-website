export function LocationInformation() {
  return (
    <article
      id="location-information"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        4. Location Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          The Merostay Android application requests optional foreground location
          permissions (<code>ACCESS_FINE_LOCATION</code> and{" "}
          <code>ACCESS_COARSE_LOCATION</code>) only while the app is open and you
          choose to use location-assisted features.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            How Location Is Used
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>To center the map and discover nearby rooms, flats, or hostels</li>
            <li>To let property owners pinpoint accurate listing coordinates on the map</li>
            <li>To calculate approximate distance indicators on listings when location is active</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Your Control
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Location permission is optional. You can browse, search by area/city text, filter, chat, and manage listings without granting location access.</li>
            <li>You can revoke location permission anytime via Android Settings &rarr; Apps &rarr; Merostay &rarr; Permissions &rarr; Location.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            What We Do Not Do
          </h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>We do not request background location access (<code>ACCESS_BACKGROUND_LOCATION</code>) or track your movements in the background.</li>
            <li>We do not retain a chronological location history log of seekers.</li>
            <li>We do not sell or share your location with advertising networks.</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <p>The Merostay website does not request browser geolocation permission.</p>
        </div>
      </div>
    </article>
  );
}
