import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { DeleteAccountView } from "@/components/delete-account/DeleteAccountView";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description:
    "Request permanent self-service deletion of your Merostay account and associated personal data via web verification or inside the Android app.",
  alternates: {
    canonical: `${SITE_URL}/delete-account`,
  },
};

export const dynamic = "force-dynamic";

export default function DeleteAccountPage() {
  return (
    <MainLayout>
      <DeleteAccountView />
    </MainLayout>
  );
}
