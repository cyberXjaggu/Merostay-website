import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { SupportCenter } from "@/components/support/SupportCenter";
import { SupportCTA } from "@/components/support/SupportCTA";

export const metadata: Metadata = {
  title: "Support — Merostay",
  description:
    "Get help with the Merostay Android app, account access and accommodation discovery.",
};

export default function SupportPage() {
  return (
    <MainLayout>
      <SupportCenter />
      <SupportCTA />
    </MainLayout>
  );
}