import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { About } from "@/components/sections/About";
import { PurposeAndValues } from "@/components/sections/PurposeAndValues";
import { AboutImpactStats } from "@/components/sections/AboutImpactStats";
import { ClientLogosMarquee } from "@/components/sections/ClientLogosMarquee";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Vionsys Global - our mission, values, leadership team, and 15+ years of delivering exceptional digital solutions to clients worldwide.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <About />
        <AboutImpactStats />
        <PurposeAndValues />
        <ClientLogosMarquee />
        <CTA
          eyebrow="READY TO TAKE YOUR BRAND AHEAD?"
          headline="Let's Build a Stronger Digital Presence for Your Business."
          description="Whether you're looking to redesign your website, strengthen your brand identity or improve your visibility through SEO and digital marketing, Vionsys Global brings the strategy and creative expertise to help you move forward."
          primaryCtaLabel="Schedule a Consultation"
        />
      </main>
      <Footer />
    </>
  );
}