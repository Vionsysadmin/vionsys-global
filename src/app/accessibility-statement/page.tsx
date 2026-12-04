import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "Vionsys Global's commitment to accessible digital experiences and WCAG best practices.",
};

export default function AccessibilityStatementPage() {
  return (
    <LegalPage
      title="Accessibility Statement"
      subtitle="Our ongoing commitment to ensuring an inclusive, keyboard- and screen-reader-friendly digital experience."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "Our Commitment",
          body: "Vionsys Global strives to conform to WCAG 2.1 Level AA guidelines across navigation, color contrast in both dark and light themes, semantic landmarks, and interactive form controls.",
        },
        {
          heading: "Motion & Assistive Technology",
          body: "Interactive animations respect prefers-reduced-motion preferences, and form validation errors announce clearly via accessible status regions.",
        },
        {
          heading: "Feedback",
          body: "If you encounter any accessibility barrier on our website, please email info@vionsysglobal.com so we can assist you and resolve the issue promptly.",
        },
      ]}
    />
  );
}
