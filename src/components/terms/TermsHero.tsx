import { TERMS_LAST_UPDATED } from "@/lib/constants";

export function TermsHero() {
  return (
    <section className="bg-background py-16 sm:py-20 lg:py-24 border-b border-border">
      <div className="container-merostay max-w-3xl">
        <p className="text-xs font-semibold text-primary tracking-widest uppercase mb-4">
          MEROSTAY TERMS
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
          Terms of Service
        </h1>
        <p className="text-lg text-secondary-text leading-relaxed mb-8 max-w-2xl">
          These terms describe the general conditions for using the Merostay website and Android application.
        </p>
        <p className="text-sm text-muted-text">
          Last updated: {TERMS_LAST_UPDATED}
        </p>
      </div>
    </section>
  );
}