import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { WhyMerostay } from "@/components/home/WhyMerostay";
import { AppShowcase } from "@/components/home/AppShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";
import { SupportCTA } from "@/components/home/SupportCTA";

export const metadata: Metadata = {
  title: "Merostay — Find Your Place",
  description:
    "Discover rooms, flats and hostels with Merostay. Explore accommodation through a simple and user-friendly experience.",
};

export default function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Categories />
      <WhyMerostay />
      <AppShowcase />
      <HowItWorks />
      <SupportCTA />
    </MainLayout>
  );
}