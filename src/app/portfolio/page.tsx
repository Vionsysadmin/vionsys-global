import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Portfolio } from "@/components/sections/Portfolio";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Explore Vionsys Global's portfolio of successful digital transformation projects across healthcare, fintech, e-commerce, education, logistics, and manufacturing.",
};

export default function PortfolioPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Portfolio />
        <CTA />
      </main>
      <Footer />
    </>
  );
}