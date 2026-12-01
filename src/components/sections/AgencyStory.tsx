import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

export function AgencyStory() {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-[#dce2e5] relative overflow-hidden">
      <div className="glow-orb-cyan top-1/3 -right-20 w-[500px] h-[500px]" />

      <div className="container-ny7 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <Reveal className="lg:col-span-7 space-y-6" direction="up">
            <div className="ny7-tag">
              <span>[PASSIONATE PEOPLE]</span>
            </div>

            <h2 className="ny7-h2 leading-tight">
              The People Behind Vionsys Global
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#4b5e66] leading-relaxed">
              <p>
                Eighty-plus people. Spread across <strong className="text-[#112d38]">Pune, the United States, and Dubai</strong>. Each of us came from the discipline we now practice — brand strategists who&apos;ve audited global companies, content writers who&apos;ve built editorial programmes from nothing, and digital specialists who&apos;ve managed campaigns across four continents.
              </p>
              <p className="text-sm sm:text-base text-[#667880]">
                We are not generalists who learned branding from a course. We are practitioners who chose it.
              </p>
            </div>

            <div className="pt-2">
              <Link href="/about" className="btn-ny7-primary group">
                <span>CHECK OUT OUR STORY</span>
                <svg className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </Reveal>

          {/* Right Agency Feature Card */}
          <Reveal className="lg:col-span-5" delay={140} direction="up">
            <div className="chamfer-frame shadow-[0_12px_32px_rgba(17,45,56,0.06)]">
              <div className="chamfer-frame-inner !bg-[#f7f8f9] p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#7ba6b8]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 chamfer-sm bg-white border border-[#dce2e5] text-[#165b6d] text-xs font-bold uppercase tracking-widest">
                  VIONSYS GLOBAL
                </div>

                <h3 className="text-2xl font-bold text-[#112d38] tracking-tight">
                  Brand First. Growth Always.
                </h3>

                <p className="text-sm text-[#4b5e66] leading-relaxed">
                  We are the only agency combining brand strategy, marketing execution, and technology under one roof — building the foundation that makes execution compound.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    "Brand Strategy Before Marketing Execution",
                    "GEO: Generative Engine & AI Search Optimisation",
                    "85%+ Long-Term Client Retention Rate",
                    "Serving USA, UAE, UK, Australia & India",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-[#112d38]">
                      <svg className="h-4 w-4 text-[#165b6d] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
