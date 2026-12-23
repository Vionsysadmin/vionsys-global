import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Vionsys Global's core digital services including Web Design, Digital Marketing, Website Development, Branding & Visual Identity, SEO, and Professional Photography.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <ServicesAccordion />
        <CTA
          eyebrow="READY TO TAKE YOUR BRAND AHEAD?"
          headline="Let's Build a Stronger Digital Presence for Your Business."
          description="Whether you're looking to redesign your website, strengthen your brand identity or improve your visibility through SEO and digital marketing, Vionsys Global brings the strategy and creative expertise to help you move forward."
          primaryCtaLabel="Talk to Our Team"
        />
      </main>
      <Footer />
    </>
  );
}