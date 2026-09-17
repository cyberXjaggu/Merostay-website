import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { DeleteAccountView } from "@/components/delete-account/DeleteAccountView";

export const metadata: Metadata = {
  title: "Delete Your Account — Merostay",
  description:
    "Learn how to delete your Merostay account and understand what happens to your associated personal information.",
};

export default function DeleteAccountPage() {
  return (
    <MainLayout>
      <DeleteAccountView />
    </MainLayout>
  );
}