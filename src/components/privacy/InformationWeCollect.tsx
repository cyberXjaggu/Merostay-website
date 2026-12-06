import Link from "next/link";

export function InformationWeCollect() {
  return (
    <article
      id="information-we-collect"
      className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs"
    >
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        2. Information We Collect
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          We collect only the information needed to provide account authentication,
          property discovery, listing management, direct messaging, push
          notifications, and verified account deletion.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Android Application
          </h3>

          <h4 className="font-semibold text-dark-navy mb-1.5">
            Account &amp; Profile Information
          </h4>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>Email address and password credentials (managed via Supabase Auth; passwords are stored hashed, never plaintext)</li>
            <li>Phone number (when using phone authentication or optional profile contact)</li>
            <li>Name / display name and optional profile photo</li>
            <li>Saved (favorite) property listings and notification preferences</li>
          </ul>

          <h4 className="font-semibold text-dark-navy mb-1.5">
            Owner Listings &amp; Optional Verification Records
          </h4>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>Property title, description, category (room, flat, hostel), pricing, and amenities</li>
            <li>Property address and map coordinates selected by the owner</li>
            <li>Property photographs uploaded from your camera or photo gallery</li>
            <li>
              <strong>Optional identity verification (KYC):</strong> if an owner
              voluntarily submits verification details (such as document type,
              identification number, and document image), those files are stored in
              restricted private storage and are not mandatory for core account use
            </li>
          </ul>

          <h4 className="font-semibold text-dark-navy mb-1.5">
            Chat Messages &amp; Push Notifications
          </h4>
          <ul className="list-disc list-inside space-y-1 mb-4">
            <li>
              Direct messages and optional chat image attachments exchanged
              between seekers and property owners
            </li>
            <li>
              Firebase Cloud Messaging (FCM) device registration tokens stored to
              deliver in-app message and property status alerts when notifications
              are enabled
            </li>
          </ul>

          <h4 className="font-semibold text-dark-navy mb-1.5">
            Device Permissions &amp; Technical Information
          </h4>
          <ul className="list-disc list-inside space-y-1">
            <li>
              <strong>Foreground Location</strong> (<code>ACCESS_FINE_LOCATION</code> and{" "}
              <code>ACCESS_COARSE_LOCATION</code>, optional): used on-demand when
              you center the discovery map or set a listing pin
            </li>
            <li>
              <strong>Camera &amp; Photos</strong> (<code>CAMERA</code> and system photo picker, optional): used when you capture or select photos for your profile, property listings, chat messages, or optional owner verification
            </li>
            <li>
              <strong>Notifications</strong> (<code>POST_NOTIFICATIONS</code>, optional): used on Android 13+ to display push notifications
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">
            Public Website
          </h3>
          <p>
            The website uses no tracking or advertising cookies and does not maintain
            persistent login sessions. When you submit the verified self-service
            form on{" "}
            <Link
              href="/delete-account"
              className="text-primary font-medium hover:underline"
            >
              /delete-account
            </Link>
            , your email address and password are transmitted over HTTPS strictly to
            verify ownership and execute deletion of your account on our backend.
            Standard hosting request metadata (such as IP address and user agent)
            may appear in short-lived Vercel web logs.
          </p>
        </div>
      </div>
    </article>
  );
}
