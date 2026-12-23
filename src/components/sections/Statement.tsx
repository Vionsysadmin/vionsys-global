import Link from "next/link";
import { Section } from "@/components/layout/Section";

export function Statement() {
  return (
    <Section
      id="statement"
      showBackground={true}
      backgroundIntensity={0.6}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="md"
    >
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-accent" />
          <span>FULL-SERVICE VIONSYS DIGITAL AGENCY</span>
          <span className="w-8 h-px bg-accent" />
        </div>

        <h2 className="ny7-h2 text-balance">
          Building Better Digital Experiences Through{" "}
          <span className="text-accent">Design and Strategy.</span>
        </h2>

        <p className="ny7-body text-balance max-w-2xl mx-auto">
          Vionsys Global brings web design, graphic design, strategic branding and e-commerce solutions together to help businesses build a stronger digital presence. We create visually engaging, user-friendly websites that combine thoughtful design with functionality, helping brands connect with their audience and create better digital experiences.
        </p>

        <div className="pt-2">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent hover:text-foreground transition-colors"
          >
            <span>DISCOVER HOW WE WORK</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </Section>
  );
}