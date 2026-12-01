import Link from "next/link";

export function Statement() {
  return (
    <section className="py-20 sm:py-28 bg-[#050508] border-y border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-ny7-grid opacity-15 pointer-events-none" />
      <div className="glow-orb-cyan top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px]" />

      <div className="container-ny7 relative z-10 text-center max-w-4xl mx-auto space-y-6">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-[#00fffc]" />
          <span>FULL-SERVICE VIONSYS DIGITAL AGENCY</span>
          <span className="w-8 h-px bg-[#00fffc]" />
        </div>

        <h2 className="ny7-h2 text-balance">
          VIONSYS Leading Web Design &amp; Digital Marketing{" "}
          <span className="text-[#00fffc]">All in One Place.</span>
        </h2>

        <p className="ny7-body text-balance max-w-2xl mx-auto">
          A leader in the web design industry, we combine cutting-edge graphic design, strategic branding, and powerful e-commerce services to help businesses grow. We build websites that are as functional as they are visually stunning.
        </p>

        <div className="pt-2">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#00fffc] hover:text-white transition-colors"
          >
            <span>DISCOVER HOW WE WORK</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
