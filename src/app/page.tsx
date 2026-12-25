import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeFaqs } from "@/components/home/HomeFaqs";
import { getValidatedPlayStore } from "@/lib/play-store";
import { generateQrSvgData } from "@/lib/qr";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    absolute: "Merostay — Find your next home in Nepal",
  },
  description:
    "Explore rooms, flats and hostels across Nepal in the Merostay Android app. Compare monthly rent, check the map and message owners directly.",
  alternates: {
    canonical: SITE_URL,
  },
};

export default function HomePage() {
  const playStore = getValidatedPlayStore();
  const qrData =
    playStore.isValid && playStore.href
      ? generateQrSvgData(playStore.href)
      : null;

  return (
    <MainLayout>
      <HomeExperience
        playStoreUrl={playStore.href}
        playStoreValid={playStore.isValid}
        qrData={qrData}
      />
      <HomeFaqs />
    </MainLayout>
  );
}
