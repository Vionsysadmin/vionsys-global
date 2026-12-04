import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vionsys Global collects, uses, and protects information submitted through our website.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How Vionsys Global handles contact enquiries, website analytics, and personal data protection."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: "When you submit an enquiry or contact form on our website, we collect the contact and project details you provide—such as your name, email address, phone number, company name, and project description—solely to respond to your request.",
        },
        {
          heading: "How We Use Your Information",
          body: "Submitted details are used to review your project requirements, communicate with you regarding Vionsys Global services, and maintain reliable website security and anti-spam protection. We do not sell or rent your personal contact information to third parties.",
        },
        {
          heading: "Data Retention & Contact",
          body: "We retain enquiry correspondence only for as long as needed to support client communication or legal obligations. You may request access to, correction of, or deletion of your contact details at any time by writing to info@vionsysglobal.com.",
        },
      ]}
    />
  );
}
