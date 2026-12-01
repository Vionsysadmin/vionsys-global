import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function Statement() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-[#dce2e5] relative overflow-hidden">
      <div className="absolute inset-0 bg-ny7-grid opacity-40 pointer-events-none" />
      <div className="glow-orb-cyan top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px]" />

      <Reveal className="container-ny7 relative z-10 text-center max-w-4xl mx-auto space-y-6">
        <div className="ny7-tag justify-center">
          <span className="w-8 h-px bg-[#165b6d]" />
          <span>[WHAT WE BELIEVE]</span>
          <span className="w-8 h-px bg-[#165b6d]" />
        </div>

        <h2 className="ny7-h2 text-balance">
          Brand Is Not a{" "}
          <span className="text-[#165b6d]">Marketing Problem.</span>
        </h2>

        <p className="ny7-body text-balance max-w-3xl mx-auto">
          Vionsys Global exists for that moment. We are a brand strategy and marketing agency working with B2B founders and CMOs in the USA, UAE, UK, and Australia. We build the brands that earn visibility — not just on Google and in search results, but in the conversations, inboxes, and AI queries where your next clients are forming opinions before they ever reach out to anyone.
        </p>

        <div className="pt-2">
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#165b6d] hover:text-[#112d38] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <span>ABOUT VIONSYS GLOBAL</span>
            <svg className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
