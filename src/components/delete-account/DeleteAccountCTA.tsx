"use client";

import Link from "next/link";
import { LifeBuoy, Shield, HelpCircle } from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function DeleteAccountCTA() {
  return (
    <article id="deletion-support" className="scroll-mt-24 rounded-2xl border-2 border-indigo-100 bg-indigo-50/40 p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        6. Need help with account deletion?
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          If you have trouble accessing the deletion option or have questions about your account, contact Merostay Support.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=Account%20Deletion%20Assistance`}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl bg-primary text-white hover:bg-primary-hover transition-colors w-full sm:w-auto"
          >
            <LifeBuoy className="h-4 w-4" />
            <span>Email Support ({SUPPORT_EMAIL})</span>
          </a>
          <Link
            href="/support"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 bg-white text-dark-navy hover:bg-slate-50 transition-colors w-full sm:w-auto"
          >
            <HelpCircle className="h-4 w-4 text-primary" />
            <span>Support Center</span>
          </Link>
          <Link
            href="/privacy"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-xl border border-slate-300 bg-white text-dark-navy hover:bg-slate-50 transition-colors w-full sm:w-auto"
          >
            <Shield className="h-4 w-4 text-primary" />
            <span>Privacy Policy</span>
          </Link>
        </div>
      </div>
    </article>
  );
}