import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServicesAccordion } from "@/components/sections/ServicesAccordion";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Vionsys Global's core digital services including Web Design, Digital Marketing, Website Maintenance, Branding & Visual Identity, SEO, and Professional Photography.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <ServicesAccordion />
        <CTA />
      </main>
      <Footer />
    </>
  );
}