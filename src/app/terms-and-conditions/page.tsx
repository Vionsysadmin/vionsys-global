import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of the Vionsys Global website and digital agency enquiry services.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="General terms governing your access to and use of the Vionsys Global website and consultation requests."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "Use of Website",
          body: "By accessing this website, you agree to use its pages and enquiry forms lawfully and without attempting to disrupt service availability, bypass rate limits, or submit automated spam.",
        },
        {
          heading: "Project Proposals & Engagements",
          body: "Information published on this site is provided for general overview purposes. Specific deliverables, timelines, intellectual property ownership, and pricing for client projects are governed exclusively by signed statements of work or master service agreements.",
        },
        {
          heading: "Intellectual Property",
          body: "All branding, copy, graphics, and source layouts published on Vionsys Global remain the property of Vionsys Global unless otherwise stated.",
        },
      ]}
    />
  );
}
