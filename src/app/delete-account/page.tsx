import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { DeleteAccountView } from "@/components/delete-account/DeleteAccountView";

export const metadata: Metadata = {
  title: "Delete Your Account — Merostay",
  description:
    "Request permanent self-service deletion of your Merostay account and associated personal data via web verification or inside the Android app.",
};

export const dynamic = "force-dynamic";

export default function DeleteAccountPage() {
  return (
    <MainLayout>
      <DeleteAccountView />
    </MainLayout>
  );
}
