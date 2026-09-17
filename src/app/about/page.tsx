import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { AboutHero } from "@/components/about/AboutHero";
import { WhatIsMerostay } from "@/components/about/WhatIsMerostay";
import { WhatMerostayFocusesOn } from "@/components/about/WhatMerostayFocusesOn";
import { DesignedAroundUser } from "@/components/about/DesignedAroundUser";
import { AboutCTA } from "@/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Merostay — Find Your Place",
  description:
    "Learn about Merostay and our approach to making accommodation discovery simpler.",
};

export default function AboutPage() {
  return (
    <MainLayout>
      <AboutHero />
      <WhatIsMerostay />
      <WhatMerostayFocusesOn />
      <DesignedAroundUser />
      <AboutCTA />
    </MainLayout>
  );
}