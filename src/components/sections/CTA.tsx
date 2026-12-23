import Link from "next/link";
import { Section } from "@/components/layout/Section";

interface CTAProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  showPhone?: boolean;
}

export function CTA({
  eyebrow = "READY TO MAKE A STRONGER DIGITAL IMPACT?",
  headline = "From website redesigns and SEO to brand strategy and digital marketing, Vionsys Global brings the creative expertise and strategic thinking to help your business grow.",
  description = "Get in touch today to discuss your goals and explore the right approach for your brand.",
  primaryCtaLabel = "GET STARTED",
  primaryCtaHref = "/contact",
  showPhone = true,
}: CTAProps) {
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
      <div className="text-center max-w-7xl mx-auto space-y-8">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-accent" />
          <span>{eyebrow}</span>
          <span className="w-8 h-px bg-accent" />
        </div>

        <h2 className="ny7-h2 text-balance leading-tight">
          {headline}
        </h2>

        <p className="ny7-body text-balance max-w-2xl mx-auto text-sm sm:text-base">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href={primaryCtaHref} className="btn-ny7-primary w-full sm:w-auto">
            <span>{primaryCtaLabel}</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          {showPhone && (
            <a href="tel:+919223001982" className="btn-ny7-secondary w-full sm:w-auto">
              <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>CALL +91 9223001982</span>
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
