import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { DownloadHero } from "@/components/download/DownloadHero";
import { ExploreCategories } from "@/components/download/ExploreCategories";
import { AppPreview } from "@/components/download/AppPreview";
import { GettingStarted } from "@/components/download/GettingStarted";
import { DownloadCTA } from "@/components/download/DownloadCTA";

export const metadata: Metadata = {
  title: "Get the Merostay App — Android",
  description: "Download the Merostay Android app to explore rooms, flats and hostels.",
};

export default function DownloadPage() {
  return (
    <MainLayout>
      <DownloadHero />
      <ExploreCategories />
      <AppPreview />
      <GettingStarted />
      <DownloadCTA />
    </MainLayout>
  );
}