import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { Services } from "@/components/sections/Services";
import { Industries } from "@/components/sections/Industries";
import { ClientsShowcase } from "@/components/sections/ClientsShowcase";
import { AgencyStory } from "@/components/sections/AgencyStory";
import { FirmGlimpse } from "@/components/sections/FirmGlimpse";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Intro Statement Banner */}
        <Statement />

        {/* 3. Core Services Grid (The 6 Pillars) */}
        <Services />

        {/* 4. Industry-Specific Expertise (Industries 1 - 6) */}
        <Industries />

        {/* 5. Our Clients & Project Showcase */}
        <ClientsShowcase />

        {/* 6. Agency Story & Proven Strategies */}
        <AgencyStory />

        {/* 7. Key Firm Metrics: A Glimpse into Our Firm */}
        <FirmGlimpse />

        {/* 8. Client Testimonials */}
        <Testimonials />

        {/* 9. Pre-Footer Call to Action */}
        <CTA />
      </main>
      <Footer />
    </>
  );
}
