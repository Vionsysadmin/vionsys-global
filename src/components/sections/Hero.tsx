"use client";

import Link from "next/link";
import { StellarChrome3D } from "@/components/ui/StellarChrome3D";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-28 pb-14 bg-[radial-gradient(ellipse_at_center,_#f7f9fa_0%,_#eceff1_58%,_#dfe6ea_100%)] border-b border-[#dce2e5]">
      {/* Subtle architectural hairline grid */}
      <div className="absolute inset-0 bg-ny7-grid opacity-30 pointer-events-none" />

      {/* Real-Time 3D Liquid-Chrome Ribbon (Stellar Launch Hero Motion) */}
      <StellarChrome3D
        variant="hero-ribbon"
        className="absolute inset-0 w-full h-full z-[1]"
      />

      {/* Atmospheric mist & warm copper bounce accents */}
      <div className="glow-orb-cyan -top-24 -left-24 w-[520px] h-[520px]" />
      <div className="glow-orb-blue top-1/3 -right-24 w-[560px] h-[560px]" />

      {/* Centered Stellar Launch Hero Typography */}
      <div className="container-ny7 relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          {/* Editorial Eyebrow Pill */}
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-fade-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-sm border border-cyan-200/80 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#0e7490] shadow-[0_4px_16px_rgba(14,116,144,0.08)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#0d9488]" aria-hidden="true" />
            <span>BRAND FIRST. GROWTH ALWAYS.</span>
          </div>

          {/* Main Headline - Deep Petrol Navy with Gradient Accent */}
          <h1
            style={{ animationDelay: "100ms" }}
            className="ny7-h1 text-balance animate-fade-up !text-[#112d38] !tracking-[-0.035em] !leading-[0.98]"
          >
            Let&apos;s Tell Your Brand Story Through{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e7490] via-[#0d9488] to-[#2563eb]">
              Design, Strategy &amp; Branding.
            </span>
          </h1>

          {/* Subtitle - crisp scannable copy */}
          <p
            style={{ animationDelay: "200ms" }}
            className="text-sm sm:text-base leading-relaxed text-[#4b5e66] max-w-2xl mx-auto text-balance animate-fade-up"
          >
            Because in the end, your buyers do not choose the best product. They choose the brand they understood first.
          </p>

          {/* Action Buttons */}
          <div
            style={{ animationDelay: "300ms" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 animate-fade-up"
          >
            <Link href="/contact" className="btn-ny7-primary group w-full sm:w-auto !py-3 !px-6">
              <span>START A CONVERSATION</span>
              <svg className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <Link href="/about" className="btn-ny7-secondary w-full sm:w-auto !py-3 !px-6">
              <span>CHECK OUT OUR STORY</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Compact Chamfered Trust Strip tucked cleanly at bottom without blocking the 3D wave */}
      <div className="container-ny7 relative z-10 mt-8">
        <div
          style={{ animationDelay: "400ms" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto text-left"
        >
          {[
            { title: "80+", desc: "Brand & Marketing Experts", accent: "text-[#0e7490]", bar: "bg-gradient-to-r from-[#0e7490] to-[#06b6d4]" },
            { title: "52", desc: "Enterprise Clients", accent: "text-[#2563eb]", bar: "bg-gradient-to-r from-[#2563eb] to-[#6366f1]" },
            { title: "90%+", desc: "Client Retention Rate", accent: "text-[#059669]", bar: "bg-gradient-to-r from-[#059669] to-[#10b981]" },
            { title: "3 Offices", desc: "Pune • USA • Dubai", accent: "text-[#d97706]", bar: "bg-gradient-to-r from-[#d97706] to-[#f59e0b]" },
          ].map((item, idx) => (
            <div key={idx} className="chamfer-frame shadow-[0_4px_16px_rgba(17,45,56,0.06)]">
              <div className="chamfer-frame-inner bg-white/95 backdrop-blur-sm px-3.5 py-2.5 relative overflow-hidden">
                <div className={`h-0.5 w-8 rounded-full mb-1.5 ${item.bar}`} />
                <div className={`text-xs font-extrabold uppercase tracking-wider ${item.accent}`}>{item.title}</div>
                <div className="text-[10px] text-[#4b5e66] uppercase tracking-tight mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
