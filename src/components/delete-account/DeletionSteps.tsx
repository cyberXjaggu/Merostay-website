"use client";

import { ACCOUNT_DELETION_PROCESS } from "@/lib/constants";
import { AlertCircle } from "lucide-react";

export function DeletionSteps() {
  return (
    <article id="how-to-delete" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        1. How to delete your account
      </h2>
      <p className="text-sm sm:text-base text-secondary-text leading-relaxed mb-6">
        Account deletion is performed directly through the Merostay Android application.
      </p>

      <ol className="space-y-4 mb-6">
        {ACCOUNT_DELETION_PROCESS.steps.map((step, index) => (
          <li key={index} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="h-6 w-6 rounded-lg bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {index + 1}
            </span>
            <p className="text-sm text-secondary-text leading-relaxed pt-0.5">{step}</p>
          </li>
        ))}
      </ol>

      <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/50 flex items-start gap-3 mb-4">
        <AlertCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <p className="text-xs text-secondary-text leading-relaxed">
          {ACCOUNT_DELETION_PROCESS.verificationNote}
        </p>
      </div>

      <p className="text-xs text-secondary-text">
        {ACCOUNT_DELETION_PROCESS.fallbackNote}
      </p>
    </article>
  );
}