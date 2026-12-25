import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { PRIVACY_POLICY_LAST_UPDATED, SITE_URL } from "@/lib/constants";
import { PrivacyIntroduction } from "@/components/privacy/PrivacyIntroduction";
import { InformationWeCollect } from "@/components/privacy/InformationWeCollect";
import { HowWeUseInformation } from "@/components/privacy/HowWeUseInformation";
import { LocationInformation } from "@/components/privacy/LocationInformation";
import { AccountInformation } from "@/components/privacy/AccountInformation";
import { PropertyOwnerInformation } from "@/components/privacy/PropertyOwnerInformation";
import { StorageSecurity } from "@/components/privacy/StorageSecurity";
import { ThirdPartyServices } from "@/components/privacy/ThirdPartyServices";
import { DataRetention } from "@/components/privacy/DataRetention";
import { AccountDeletion } from "@/components/privacy/AccountDeletion";
import { ChildrensPrivacy } from "@/components/privacy/ChildrensPrivacy";
import { PrivacyChoices } from "@/components/privacy/PrivacyChoices";
import { PolicyChanges } from "@/components/privacy/PolicyChanges";
import { PrivacyContact } from "@/components/privacy/PrivacyContact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Merostay Privacy Policy to understand how information is handled across the Merostay website and Android application.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
};

const privacySections = [
  { id: "introduction", title: "Introduction" },
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use", title: "How We Use Information" },
  { id: "location-information", title: "Location Information" },
  { id: "account-information", title: "Account Information" },
  { id: "property-owner-information", title: "Property, Chat & Owner Verification" },
  { id: "storage-security", title: "Storage & Security" },
  { id: "third-party-services", title: "Service Providers" },
  { id: "data-retention", title: "Data Retention" },
  { id: "account-deletion", title: "Account Deletion" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "privacy-choices", title: "Privacy Choices" },
  { id: "policy-changes", title: "Policy Changes" },
  { id: "privacy-contact", title: "Contact Information" },
];

export default function PrivacyPage() {
  return (
    <MainLayout>
      <LegalLayout
        title="Privacy Policy"
        description="At Merostay, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, share and safeguard your information when you use the Merostay mobile application and related services."
        lastUpdated={PRIVACY_POLICY_LAST_UPDATED}
        badgeText="LEGAL"
        calloutType="privacy"
        sections={privacySections}
      >
        <PrivacyIntroduction />
        <InformationWeCollect />
        <HowWeUseInformation />
        <LocationInformation />
        <AccountInformation />
        <PropertyOwnerInformation />
        <StorageSecurity />
        <ThirdPartyServices />
        <DataRetention />
        <AccountDeletion />
        <ChildrensPrivacy />
        <PrivacyChoices />
        <PolicyChanges />
        <PrivacyContact />
      </LegalLayout>
    </MainLayout>
  );
}