export function HowWeUseInformation() {
  return (
    <article id="how-we-use" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        3. How We Use Information
      </h2>
      <div className="prose prose-slate max-w-none space-y-6 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          We use the information we collect only for the purposes described below. We do not sell personal information.
        </p>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Android Application</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Creating and managing your account</li>
            <li>Authenticating you and keeping your account secure</li>
            <li>Providing the accommodation discovery experience (searching, filtering, viewing property details)</li>
            <li>Displaying property information and images</li>
            <li>Supporting property owners in creating and managing their listings</li>
            <li>Saving your preferences and favorite properties</li>
            <li>Responding to support requests and inquiries</li>
            <li>Maintaining the security and integrity of the platform</li>
            <li>Preventing fraud, abuse, and unauthorized access</li>
            <li>Complying with applicable legal obligations</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-dark-navy mb-2">Website</h3>
          <ul className="list-disc list-inside space-y-1.5">
            <li>Serving the static website content</li>
            <li>Providing support and legal information</li>
            <li>Directing users to the Android application</li>
          </ul>
        </div>

        <p className="pt-2 border-t border-slate-100">
          We do not use your information for personalized advertising, profiling for marketing purposes, or selling data to third parties.
        </p>
      </div>
    </article>
  );
}