import { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { LegalLayout } from "@/components/layout/LegalLayout";
import { TERMS_LAST_UPDATED, SITE_URL } from "@/lib/constants";
import { AcceptanceOfTerms } from "@/components/terms/AcceptanceOfTerms";
import { UsingMerostay } from "@/components/terms/UsingMerostay";
import { UserAccounts } from "@/components/terms/UserAccounts";
import { OwnerPropertyListings } from "@/components/terms/OwnerPropertyListings";
import { AcceptableUse } from "@/components/terms/AcceptableUse";
import { PropertyInteractions } from "@/components/terms/PropertyInteractions";
import { IntellectualProperty } from "@/components/terms/IntellectualProperty";
import { AvailabilityChanges } from "@/components/terms/AvailabilityChanges";
import { AccountTermination } from "@/components/terms/AccountTermination";
import { Disclaimer } from "@/components/terms/Disclaimer";
import { TermsChanges } from "@/components/terms/TermsChanges";
import { GoverningLaw } from "@/components/terms/GoverningLaw";
import { TermsContact } from "@/components/terms/TermsContact";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Read the Merostay Terms & Conditions for information about using the Merostay website and Android application.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
};

const termsSections = [
  { id: "acceptance-of-terms", title: "Acceptance of Terms" },
  { id: "using-merostay", title: "Using Merostay" },
  { id: "user-accounts", title: "User Accounts" },
  { id: "owner-property-listings", title: "Owner & Property Listings" },
  { id: "acceptable-use", title: "Acceptable Use" },
  { id: "property-interactions", title: "Property Interactions" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "availability-changes", title: "Availability & Changes" },
  { id: "account-termination", title: "Account Suspension & Termination" },
  { id: "disclaimer", title: "Disclaimers & Liability" },
  { id: "terms-changes", title: "Changes to Terms" },
  { id: "governing-law", title: "Governing Law" },
  { id: "terms-contact", title: "Contact Information" },
];

export default function TermsPage() {
  return (
    <MainLayout>
      <LegalLayout
        title="Terms & Conditions"
        description="These Terms & Conditions govern your use of the Merostay mobile application and related services. By using Merostay, you agree to these terms. Please read them carefully."
        lastUpdated={TERMS_LAST_UPDATED}
        badgeText="LEGAL"
        calloutType="terms"
        sections={termsSections}
      >
        <AcceptanceOfTerms />
        <UsingMerostay />
        <UserAccounts />
        <OwnerPropertyListings />
        <AcceptableUse />
        <PropertyInteractions />
        <IntellectualProperty />
        <AvailabilityChanges />
        <AccountTermination />
        <Disclaimer />
        <TermsChanges />
        <GoverningLaw />
        <TermsContact />
      </LegalLayout>
    </MainLayout>
  );
}