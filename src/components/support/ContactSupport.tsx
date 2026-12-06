"use client";

import { Mail, Copy, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/constants";

export function ContactSupport() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPPORT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section-padding-sm bg-white" id="contact-support">
      <div className="container-merostay">
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Contact Card */}
          <div className="lg:col-span-7 rounded-3xl border-2 border-indigo-100 bg-indigo-50/40 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-3 py-1 text-xs font-semibold mb-6">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>PRIMARY CONTACT METHOD</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-dark-navy mb-3">
                Contact Merostay Support
              </h2>
              <p className="text-base text-secondary-text leading-relaxed mb-8">
                For technical issues with the Merostay Android application,
                account inquiries, or deletion assistance, contact our verified
                support email below.
              </p>

              {/* Prominent Email Box */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-muted-text uppercase tracking-wider block mb-1">
                    Official Support Email
                  </span>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-lg sm:text-xl font-bold text-primary hover:text-primary-hover transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 px-4 py-2.5 text-xs font-semibold text-dark-navy transition-colors w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label={
                      copied ? "Email address copied" : "Copy email address"
                    }
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-4 w-4 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-4 w-4 text-secondary-text"
                          aria-hidden="true"
                        />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="inline-flex items-center justify-center rounded-xl bg-primary hover:bg-primary-hover px-4 py-2.5 text-xs font-semibold text-white transition-colors w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Open Mail
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-indigo-100/80 flex items-center gap-2 text-xs text-secondary-text">
              <ShieldCheck
                className="h-4 w-4 text-primary shrink-0"
                aria-hidden="true"
              />
              <span>
                Official Merostay support correspondence is handled only through{" "}
                <strong>{SUPPORT_EMAIL}</strong>.
              </span>
            </div>
          </div>

          {/* Side Helper Card: Account Self-Service */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 rounded-xl bg-slate-200 text-dark-navy flex items-center justify-center mb-6">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-dark-navy mb-3">
                Account Deletion &amp; Privacy
              </h3>
              <p className="text-sm text-secondary-text leading-relaxed mb-6">
                Delete your account immediately without reinstalling the mobile
                app using our verified web portal, or open Profile &rarr; Privacy
                &amp; Security inside the Android app.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200/70">
              <Link
                href="/delete-account"
                className="inline-flex items-center justify-between w-full rounded-xl bg-white hover:bg-slate-100/80 px-4 py-3 text-xs font-semibold text-dark-navy border border-slate-200 transition-colors group"
              >
                <span>Open Account Deletion Portal</span>
                <ArrowRight
                  className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
