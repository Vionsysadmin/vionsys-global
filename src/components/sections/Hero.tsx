"use client";

import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 bg-black">
      {/* Background Grid & Lighting Effects */}
      <div className="absolute inset-0 bg-ny7-grid opacity-25 pointer-events-none" />
      <div className="glow-orb-cyan -top-20 -left-20 w-[550px] h-[550px]" />
      <div className="glow-orb-blue top-1/3 -right-20 w-[600px] h-[600px]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      <div className="container-ny7 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#00fffc]/10 border border-[#00fffc]/30 text-[#00fffc] text-xs font-bold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(0,255,252,0.2)]">
            <span className="h-2 w-2 rounded-full bg-[#00fffc] animate-ping" />
            <span>VIONSYS LEADER IN WEBSITE DESIGN AND DIGITAL GROWTH</span>
          </div>

          {/* Main Headline */}
          <h1 className="ny7-h1 text-balance">
            Branding, SEO, and Marketing Strategies{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#00fffc] to-[#116dff]">
              Built to Scale.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="ny7-body max-w-2xl mx-auto text-balance">
            With over 20 years of experience, Vionsys Digital is a top website design agency, creating powerful, SEO-optimized websites and branding solutions that drive real business results. From startups to enterprise, we design for growth.
          </p>

          {/* Action Buttons */}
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

          {/* Floating Trust Pills */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
            {[
              { title: "20+ Years", desc: "Digital Experience" },
              { title: "100%", desc: "Client Satisfaction" },
              { title: "VIONSYS", desc: "Global Reach" },
              { title: "Wix Studio", desc: "Certified Agency" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0c0c11]/80 backdrop-blur-sm border border-white/10 rounded-xl p-3.5 hover:border-[#00fffc]/40 transition-all"
              >
                <div className="text-sm font-bold text-[#00fffc] uppercase tracking-wider">{item.title}</div>
                <div className="text-xs text-[#939393] uppercase tracking-tight mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
