import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { HOME_FAQS } from "@/lib/site-data";

export function HomeFaqs() {
  return (
    <section
      id="faqs"
      className="scroll-mt-24 border-t border-border bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="container-merostay">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-primary">
              <span className="h-0.5 w-6 bg-primary" aria-hidden="true" />
              <span>FAQs</span>
            </div>
            <h2 className="mt-3 text-[30px] sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-[-0.04em] text-dark-navy text-balance">
              Good to know
            </h2>
            <p className="mt-3 text-[15px] sm:text-base text-secondary-text leading-relaxed max-w-sm">
              Still have a question?{" "}
              <Link
                href="/support"
                className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
              >
                Get support
              </Link>
              .
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="divide-y divide-border border-t border-b border-border md:border-t-0">
              {HOME_FAQS.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex min-h-[54px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[16px] sm:text-[17px] font-semibold leading-snug text-dark-navy hover:text-primary transition-colors">
                    <span>{faq.question}</span>
                    <span className="shrink-0 text-primary" aria-hidden="true">
                      <Plus className="h-5 w-5 group-open:hidden" />
                      <Minus className="hidden h-5 w-5 group-open:block" />
                    </span>
                  </summary>
                  <div className="pb-4 pr-6 text-[15px] leading-[1.65] text-secondary-text">
                    <p>{faq.answer}</p>
                    {faq.link && (
                      <p className="mt-2">
                        <Link
                          href={faq.link.href}
                          className="font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
                        >
                          {faq.link.label}
                        </Link>
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
