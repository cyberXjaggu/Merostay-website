export function RetainedInformation() {
  return (
    <article id="retained-information" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        3. Information that may be retained
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          Certain information may be retained when required by law or reasonably necessary for legitimate security, fraud-prevention, dispute-resolution, or compliance purposes.
        </p>
        <p>
          This may include:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Transaction or financial records required by applicable law</li>
          <li>Anonymized analytics data used for service improvement</li>
          <li>Security logs related to fraud prevention or abuse detection</li>
          <li>Records necessary to resolve pending disputes or enforce terms</li>
        </ul>
        <p className="pt-2">
          Retained data is stored securely with restricted access and is deleted when no longer required for these purposes. We do not retain your account profile, saved properties, or authentication credentials for these purposes.
        </p>
      </div>
    </article>
  );
}