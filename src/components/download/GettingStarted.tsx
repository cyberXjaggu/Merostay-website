import { Download, UserPlus, Compass } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Install Merostay",
    icon: Download,
    description: "Install the official Merostay app directly on your Android device from Google Play.",
  },
  {
    number: "02",
    title: "Set Up Account",
    icon: UserPlus,
    description: "Sign in with your email or phone number to personalize your saved stays and searches.",
  },
  {
    number: "03",
    title: "Explore Stays",
    icon: Compass,
    description: "Browse categorized rooms, flats, and hostels with verified information in your neighborhood.",
  },
] as const;

export function GettingStarted() {
  return (
    <section className="section-merostay bg-slate-50 border-t border-slate-200/80" id="getting-started">
      <div className="container-merostay">
        <header className="max-w-2xl mx-auto text-center mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-primary mb-3 border border-indigo-100">
            <span>ONBOARDING</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-dark-navy mb-3">
            Getting started is simple
          </h2>
          <p className="text-sm sm:text-base text-secondary-text leading-relaxed">
            Follow these three straightforward steps to begin finding your place.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 max-w-5xl mx-auto">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-8 shadow-xs flex flex-col items-center text-center group hover:border-indigo-200 hover:shadow-xs transition-all duration-200"
              >
                <div className="relative mb-4 sm:mb-6">
                  <div className="h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-indigo-50 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-dark-navy text-white text-[10px] sm:text-xs font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-base sm:text-xl font-bold text-dark-navy mb-1.5 sm:mb-2.5">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}