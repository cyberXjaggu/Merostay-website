"use client";

import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { Mail, LifeBuoy } from "lucide-react";

export function AccountAccessHelp() {
  return (
    <article id="account-access-help" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        4. Can&rsquo;t access your account?
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          If you cannot access the account deletion option in the Merostay Android app, or if you are unable to sign in to your account, you can contact Merostay Support for assistance.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=Account%20Deletion%20Assistance`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-primary text-white hover:bg-primary-hover transition-colors w-full sm:w-auto"
          >
            <Mail className="h-4 w-4" />
            <span>Email Support ({SUPPORT_EMAIL})</span>
          </a>
          <Link
            href="/support"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 bg-white text-dark-navy hover:bg-slate-50 transition-colors w-full sm:w-auto"
          >
            <LifeBuoy className="h-4 w-4 text-primary" />
            <span>Visit Support Page</span>
          </Link>
        </div>
        <p className="text-xs text-muted-text pt-2 border-t border-slate-100">
          Please include the email address or phone number associated with your account so we can help you effectively.
        </p>
      </div>
    </article>
  );
}