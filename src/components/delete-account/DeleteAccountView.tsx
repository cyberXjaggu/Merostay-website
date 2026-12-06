"use client";

import Link from "next/link";
import {
  MessageSquare,
  Info,
  Mail,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { DeleteAccountForm } from "@/components/delete-account/DeleteAccountForm";

const inAppSteps = [
  {
    step: 1,
    title: "Open the Merostay Android app",
    description:
      "Sign in and open the Profile tab (or Owner Dashboard profile tab for property owners).",
  },
  {
    step: 2,
    title: "Go to Privacy & Security → Delete Account",
    description:
      'Tap "Privacy & Security", then choose "Delete Account" to open the permanent removal confirmation sheet.',
  },
  {
    step: 3,
    title: "Verify & Confirm Immediate Deletion",
    description:
      "Re-authenticate with your current password (required to confirm an active email-and-password session), check the confirmation box, and submit.",
  },
];

export function DeleteAccountView() {
  return (
    <div className="bg-white py-6 sm:py-10 lg:py-16">
      <div className="container-merostay">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Web Self-Service Portal, App Steps & Detailed Disclosures */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 mb-3 border border-slate-200/80">
                <span>ACCOUNT DELETION</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-2 sm:mb-3">
                Delete Your Merostay Account
              </h1>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                Request permanent deletion directly on the web below without
                reinstalling the Android app, or complete deletion inside the
                Merostay app.
              </p>
            </div>

            {/* Option 1: Verified Web Self-Service Form */}
            <div className="rounded-2xl border-2 border-indigo-100 bg-slate-50/50 p-5 sm:p-7 mb-8 sm:mb-10 shadow-2xs">
              <div className="flex items-start gap-3 mb-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-dark-navy">
                    Option 1: Request Deletion Directly on Web
                  </h2>
                  <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mt-0.5">
                    Sign in with your registered email and current password to
                    verify ownership and permanently delete your account
                    immediately.
                  </p>
                </div>
              </div>

              <DeleteAccountForm />
            </div>

            {/* Option 2: In-App Deletion Steps */}
            <div className="mb-8 sm:mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Smartphone
                  className="h-5 w-5 text-primary"
                  aria-hidden="true"
                />
                <h2 className="text-base sm:text-lg font-bold text-dark-navy">
                  Option 2: Delete Inside the Merostay App
                </h2>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {inAppSteps.map((item) => (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 sm:gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs transition-all hover:border-slate-300"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold text-sm shadow-xs mt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Scope & Retention Disclosures */}
            <div className="space-y-5 sm:space-y-6 pt-6 border-t border-slate-100">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-6">
                <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-2">
                  What Gets Permanently Deleted
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-3">
                  Once your ownership verification succeeds, Merostay immediately
                  revokes active sessions and permanently removes:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-secondary-text">
                  <li>
                    Your authentication credentials, profile name, email
                    address, phone number, and profile photo.
                  </li>
                  <li>
                    Your published and draft property listings, analytics metrics,
                    and uploaded property photos.
                  </li>
                  <li>
                    Any optionally uploaded landlord identity verification (KYC)
                    records and citizenship/PAN files from private storage.
                  </li>
                  <li>
                    Your saved bookmarks, notification preferences, push
                    notification device tokens, and one-sided direct message
                    threads.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-6">
                <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-2">
                  What May Be Anonymized or Temporarily Retained
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-3">
                  To protect co-participants&rsquo; inbox continuity and platform
                  security, limited non-identifying records behave as follows:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-secondary-text">
                  <li>
                    <strong>Shared conversations:</strong> Messages sent to
                    another active user remain visible in their thread labeled
                    with an anonymized sender (<em>&ldquo;Deleted User&rdquo;</em>
                    ). If the other participant also deletes their account, the
                    conversation and chat attachments are permanently erased.
                  </li>
                  <li>
                    <strong>Security and audit events:</strong> Anonymized
                    compliance and abuse-prevention audit records (containing no
                    email addresses, phone numbers, names, or ID numbers) are
                    retained up to 365 days as described in our{" "}
                    <Link
                      href="/privacy"
                      className="text-primary font-semibold hover:underline"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>Residual file cleanup:</strong> Any stored media
                    file affected by transient network failures is queued for
                    automatic background erasure by our storage cleanup worker.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Support Assistance, Processing Notes & Caution */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-2 sm:mb-3 text-primary">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                <h3 className="text-sm sm:text-base font-bold text-dark-navy">
                  Cannot Sign In or Locked Account?
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-4">
                Email-and-password authentication is active for Merostay accounts.
                If you cannot access your password or need manual verification
                (for example, on an archived Phone-OTP or locked account), email{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-primary hover:underline break-all"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                from your registered contact details so our team can assist after
                ownership verification.
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Account%20Deletion%20Request`}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover active:bg-primary-hover px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors shadow-xs"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Support</span>
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-2 sm:mb-3 text-slate-700">
                <Info className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="text-sm sm:text-base font-bold text-dark-navy">
                  Immediate Execution
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                Automated self-service deletion (both via the web portal above
                and inside the app) terminates sessions and deletes active
                account records immediately upon verification.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 sm:p-5">
              <div className="flex items-start gap-2.5">
                <ShieldAlert
                  className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs text-amber-900 leading-relaxed font-medium">
                  Account deletion is permanent and cannot be undone. Once
                  completed, your listings, saved properties, and history cannot
                  be recovered.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
