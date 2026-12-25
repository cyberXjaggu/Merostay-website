import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { SupportCenter } from "@/components/support/SupportCenter";
import { SupportCTA } from "@/components/support/SupportCTA";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with the Merostay Android app, owner listings, reporting inaccurate pins or amenities, account access and deletion.",
  alternates: {
    canonical: `${SITE_URL}/support`,
  },
};

export default function SupportPage() {
  return (
    <MainLayout>
      <SupportCenter />
      <SupportCTA />
    </MainLayout>
  );
}
