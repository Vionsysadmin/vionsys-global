import Link from "next/link";

export function CTA() {
  return (
    <section className="py-24 sm:py-32 bg-black border-t border-white/10 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="glow-orb-cyan top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px]" />
      <div className="absolute inset-0 bg-ny7-grid opacity-20 pointer-events-none" />

      <div className="container-ny7 relative z-10 text-center max-w-4xl mx-auto space-y-8">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-[#00fffc]" />
          <span>READY TO LEAD IN YOUR INDUSTRY?</span>
          <span className="w-8 h-px bg-[#00fffc]" />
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
            <svg className="h-4 w-4 text-[#00fffc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>CALL +91 9223001982</span>
          </a>
        </div>
      </div>
    </section>
  );
}
