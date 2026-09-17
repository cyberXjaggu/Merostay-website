"use client";

import { Shield, AlertTriangle } from "lucide-react";

const infoItems = [
  "The email address associated with your Merostay account, when relevant",
  "Your device model (e.g., Samsung Galaxy, Google Pixel, Xiaomi, etc.)",
  "Your Android version (Settings → About Phone → Android Version)",
  "A clear, concise description of the issue you encountered",
  "Relevant screenshots or error messages showing the behavior",
] as const;

export function BeforeContactingSupport() {
  return (
    <section className="section-merostay bg-white" id="before-contacting">
      <div className="container-merostay">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 max-w-6xl mx-auto items-start">
          {/* Left Column: Checklist */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-secondary-text mb-4 border border-slate-200">
              <span>PREPARATION CHECKLIST</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-navy mb-4">
              Before contacting support
            </h2>
            <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-8">
              To help us diagnose and resolve your question efficiently, please consider including the following information in your message:
            </p>

            <ul className="space-y-4" role="list">
              {infoItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <div className="h-7 w-7 rounded-lg bg-indigo-100 text-primary flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Security & Privacy Cards */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            {/* Security Warning */}
            <div className="rounded-2xl border-2 border-amber-200/80 bg-amber-50/50 p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-9 w-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-dark-navy">Security Notice</h3>
              </div>
              <p className="text-sm text-secondary-text leading-relaxed">
                Never send passwords, one-time verification codes (OTP), private keys, or sensitive payment credentials to support. Merostay representatives will never ask for your account password.
              </p>
            </div>

            {/* Privacy Assurance */}
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50 p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-bold text-base text-dark-navy">Privacy Assurance</h3>
              </div>
              <p className="text-sm text-secondary-text leading-relaxed">
                Information provided during support communications is solely used to troubleshoot and resolve your technical or account issue. We do not sell or distribute support logs for external marketing purposes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}