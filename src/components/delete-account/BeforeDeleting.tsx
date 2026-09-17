export function BeforeDeleting() {
  return (
    <article id="before-deleting" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        5. Important before deleting
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <ul className="list-disc list-inside space-y-2.5">
          <li>
            <strong className="text-dark-navy">Account access will no longer be available</strong> after deletion. You will not be able to sign in with the deleted credentials.
          </li>
          <li>
            <strong className="text-dark-navy">All saved information associated with your account may be removed.</strong> This includes saved properties, preferences, and search history.
          </li>
          <li>
            <strong className="text-dark-navy">If you are a property owner,</strong> your listings and owner profile will be removed from the platform.
          </li>
          <li>
            <strong className="text-dark-navy">Account deletion is not reversible.</strong> Once the process is confirmed and completed, the account cannot be restored.
          </li>
          <li>
            <strong className="text-dark-navy">If you only want to pause your account,</strong> consider temporarily deactivating your profile instead of deleting. Contact support for assistance with deactivation.
          </li>
        </ul>
      </div>
    </article>
  );
}