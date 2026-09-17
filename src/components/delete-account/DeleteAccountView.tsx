"use client";

import { MessageSquare, Info, Mail, ShieldAlert } from "lucide-react";
import { SUPPORT_EMAIL } from "@/lib/constants";

const steps = [
  {
    step: 1,
    title: "Open the Merostay app",
    description: "Go to the Settings section in your profile.",
  },
  {
    step: 2,
    title: "Select Delete Account",
    description: 'Tap on "Delete Account" and follow the instructions.',
  },
  {
    step: 3,
    title: "Confirmation",
    description: "Your account and associated data will be deleted as per our data retention policy.",
  },
];

export function DeleteAccountView() {
  return (
    <div className="bg-white py-6 sm:py-10 lg:py-16">
      <div className="container-merostay">
        {/* 2-Column Split Matching Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Title, Steps, and Detailed Policy */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Header */}
            <div className="mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 mb-3 border border-slate-200/80">
                <span>ACCOUNT</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-2 sm:mb-3">
                Delete Your Merostay Account
              </h1>
              <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                If you wish to delete your Merostay account and associated data, you can follow the steps below.
              </p>
            </div>

            {/* 3 Numbered Steps Flow */}
            <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-3.5 sm:gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs transition-all hover:border-slate-300"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white font-bold text-sm shadow-xs mt-0.5">
                    {item.step}
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-dark-navy mb-1">{item.title}</h2>
                    <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Data Information Cards */}
            <div className="space-y-5 sm:space-y-6 pt-6 border-t border-slate-100">
              {/* What Gets Deleted */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-6">
                <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-2">
                  What Gets Deleted
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-3">
                  When you confirm deletion of your Merostay account, the following information is permanently removed:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-secondary-text">
                  <li>Your user profile, name, email address, and authentication credentials.</li>
                  <li>Your saved accommodation bookmarks and app preferences.</li>
                  <li>Any listings or property submissions associated exclusively with your personal account.</li>
                </ul>
              </div>

              {/* What May Be Retained */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-4 sm:p-6">
                <h3 className="text-sm sm:text-base font-bold text-dark-navy mb-2">
                  What May Be Retained
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-3">
                  In limited circumstances, certain records may be retained for defined periods:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-secondary-text">
                  <li>Transaction and security audit logs required to detect abuse or resolve fraud.</li>
                  <li>Records necessary to comply with applicable legal, regulatory, or tax obligations.</li>
                  <li>Aggregated, anonymized statistics that cannot be linked back to your personal identity.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Need Help? & Please Note Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5 sticky top-24">
            {/* Need Help? Card */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-4 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-2 sm:mb-3 text-primary">
                <MessageSquare className="h-5 w-5" />
                <h3 className="text-sm sm:text-base font-bold text-dark-navy">Need Help?</h3>
              </div>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed mb-4">
                If you are unable to delete your account from the app, please contact us at{" "}
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="font-semibold text-primary hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>{" "}
                with your registered email and request for account deletion.
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}?subject=Account%20Deletion%20Request`}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] rounded-xl bg-primary hover:bg-primary-hover active:bg-primary-hover px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors shadow-xs"
              >
                <Mail className="h-4 w-4" />
                <span>Email Support</span>
              </a>
            </div>

            {/* Please Note Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 sm:p-6 shadow-2xs">
              <div className="flex items-center gap-2.5 mb-2 sm:mb-3 text-slate-700">
                <Info className="h-5 w-5 text-primary" />
                <h3 className="text-sm sm:text-base font-bold text-dark-navy">Please Note</h3>
              </div>
              <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                Account deletion may take up to 7 days to be fully processed from our systems. Some information may be retained as required for legal and security purposes.
              </p>
            </div>

            {/* Security Caution Notice */}
            <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 sm:p-5">
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-900 leading-relaxed font-medium">
                  This action is permanent and cannot be undone. Once deleted, your account and bookmarks cannot be recovered.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
