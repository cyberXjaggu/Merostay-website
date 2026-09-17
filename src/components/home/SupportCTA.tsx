"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LifeBuoy, Smartphone } from "lucide-react";

export function SupportCTA() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="container-merostay">
        <div className="max-w-3xl mx-auto text-center rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 shadow-xs">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-primary mb-6 ring-1 ring-indigo-100">
            <LifeBuoy className="h-6 w-6" aria-hidden="true" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-4">
            Need help with Merostay?
          </h2>

          <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-8 max-w-xl mx-auto">
            Visit our support page or contact the Merostay support team for assistance with accounts, app questions, or troubleshooting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link href="/download">
              <Button size="lg" className="w-full sm:w-auto gap-2 px-7">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
                <span>Get the App</span>
              </Button>
            </Link>
            <Link href="/support">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 px-6">
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                <span>Contact Support</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}