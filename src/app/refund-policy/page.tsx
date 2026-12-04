import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund and milestone cancellation policy for Vionsys Global client engagements.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      subtitle="Clear expectations for project milestones, retainers, and cancellation requests."
      lastUpdated="December 2026"
      sections={[
        {
          heading: "Project Milestones & Retainers",
          body: "Because Vionsys Global services involve dedicated strategy, design, and engineering time, completed project milestones and delivered work are non-refundable once approved or delivered under the governing agreement.",
        },
        {
          heading: "Cancellation & Unbilled Work",
          body: "If an engagement is paused or cancelled prior to completion, only work completed up to the cancellation date is invoiced, and any unused advance balance is handled according to the terms of your signed service agreement.",
        },
        {
          heading: "Billing Questions",
          body: "For any billing clarification or refund review, please contact our team at info@vionsysglobal.com with your invoice reference.",
        },
      ]}
    />
  );
}
