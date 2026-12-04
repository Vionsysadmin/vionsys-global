import Link from "next/link";
import { Section } from "@/components/layout/Section";

export function CTA() {
  return (
    <Section
      id="cta"
      showBackground={true}
      backgroundIntensity={0.8}
      showGrid={true}
      showOrbs={true}
      showParticles={true}
      backgroundVideo="/videos/hero-bg2.mp4"
      padding="lg"
    >
      <div className="text-center max-w-4xl mx-auto space-y-8">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-accent" />
          <span>READY TO LEAD IN YOUR INDUSTRY?</span>
          <span className="w-8 h-px bg-accent" />
        </div>

        <h2 className="ny7-h2 text-balance leading-tight">
          Let Vionsys Digital help you build the digital foundation for growth. Contact us today to schedule a free strategy session.
        </h2>

        <p className="ny7-body text-balance max-w-2xl mx-auto text-sm sm:text-base">
          Whether you need a complete website redesign, SEO dominance, or an elevated brand identity, our VIONSYS team is ready to deliver.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/contact" className="btn-ny7-primary w-full sm:w-auto">
            <span>GET STARTED</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <a href="tel:+919223001982" className="btn-ny7-secondary w-full sm:w-auto">
            <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>CALL +91 9223001982</span>
          </a>
        </div>
      </div>
    </Section>
  );
}