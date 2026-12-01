import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function CTA() {
  return (
    <section className="py-24 sm:py-32 bg-[radial-gradient(ellipse_at_top,_#ecfeff_0%,_#f7f8f9_55%,_#eef2f6_100%)] border-t border-[#dce2e5] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="glow-orb-cyan top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px]" />
      <div className="absolute inset-0 bg-ny7-grid opacity-45 pointer-events-none" />

      <Reveal className="container-ny7 relative z-10 text-center max-w-4xl mx-auto space-y-8">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-[#0e7490]" />
          <span>[START A CONVERSATION]</span>
          <span className="w-8 h-px bg-[#0e7490]" />
        </div>

        <h2 className="ny7-h2 text-balance leading-tight">
          Most companies have marketing.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0e7490] via-[#0d9488] to-[#2563eb]">
            Very few have a brand.
          </span>
        </h2>

        <p className="ny7-body text-balance max-w-2xl mx-auto text-sm sm:text-base">
          If you want to be in the second group, start here.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/contact" className="btn-ny7-primary group w-full sm:w-auto">
            <span>START A CONVERSATION</span>
            <svg className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <a href="mailto:info@vionsysglobal.com" className="btn-ny7-secondary w-full sm:w-auto">
            <svg className="h-4 w-4 text-[#165b6d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>INFO@VIONSYSGLOBAL.COM</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
