import { SUPPORT_EMAIL } from "@/lib/constants";

export function ChildrensPrivacy() {
  return (
    <article id="childrens-privacy" className="scroll-mt-24 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs">
      <h2 className="text-xl sm:text-2xl font-bold text-dark-navy mb-4">
        11. Children&rsquo;s Privacy
      </h2>
      <div className="prose prose-slate max-w-none space-y-4 text-secondary-text text-sm sm:text-base leading-relaxed">
        <p>
          The Merostay platform is not directed to children under 13 (or the applicable age of digital consent in your jurisdiction). We do not knowingly collect personal information from children.
        </p>
        <p>
          If you are a parent or guardian and believe your child has provided us with personal information, please contact us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary font-medium hover:underline">
            {SUPPORT_EMAIL}
          </a>. If we become aware that we have collected personal information from a child without appropriate parental consent, we will take steps to delete that information.
        </p>
        <p>
          The Android application&rsquo;s content rating and target audience are configured according to Google Play policies. Users must meet the minimum age requirement to create an account.
        </p>
      </div>
    </article>
  );
}