import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Services } from "@/components/sections/Services";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore Vionsys Global's comprehensive technology services including digital transformation, custom software development, cloud solutions, AI/ML, mobile and web development.",
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Services />
        <CTA />
      </main>
      <Footer />
    </>
  );
}