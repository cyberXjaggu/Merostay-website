import { AlertTriangle } from "lucide-react";

export function WhatGetsDeleted() {
  return (
    <article id="what-gets-deleted" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        2. What happens when you delete your account
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          When you complete the account deletion process, the following information associated with your account is removed from our active systems:
        </p>
        <ul className="list-disc list-inside space-y-1.5">
          <li>Account profile information (name, email, phone number, profile photo)</li>
          <li>Authentication credentials</li>
          <li>Saved properties and preferences</li>
          <li>Search history</li>
          <li>If you are a property owner: your listings and owner profile information</li>
        </ul>
        <p>
          You will no longer be able to access your account or the Merostay application with the deleted credentials.
        </p>
        <div className="p-4 rounded-xl border border-amber-200/90 bg-amber-50/60 flex items-start gap-3">
          <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="font-semibold text-xs text-amber-900 leading-relaxed">
            Please note: Account deletion is not reversible. Once completed, the account cannot be restored.
          </p>
        </div>
      </div>
    </article>
  );
}