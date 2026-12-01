import Link from "next/link";

export function AgencyStory() {
  return (
    <section className="py-24 sm:py-32 bg-[#050508] border-t border-white/10 relative overflow-hidden">
      <div className="glow-orb-cyan top-1/3 -right-20 w-[500px] h-[500px]" />

      <div className="container-ny7 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="ny7-tag">
              <span>AGENCY PHILOSOPHY</span>
            </div>

            <h2 className="ny7-h2 leading-tight">
              Proven Web &amp; Marketing Strategies Across Diverse Sectors
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#d6dcdc] leading-relaxed">
              <p>
                With over 20 years of experience, <strong className="text-white">Vionsys Digital</strong> is a premier website design agency, delivering impactful digital solutions that drive real results.
              </p>
              <p>
                A leader in the web design industry, we combine cutting-edge graphic design, strategic branding, and powerful e-commerce services to help businesses grow.
              </p>
              <p className="text-sm sm:text-base text-[#939393]">
                Need the best website designer to elevate your brand? We blend market research, internet marketing services, and creative insight to future-proof your online presence. Powered by VIONSYS, we work with clients across the entire U.S. and globally, building websites that are as functional as they are visually stunning.
              </p>
            </div>

            <div className="pt-2">
              <Link href="/about" className="btn-ny7-primary">
                <span>READ MORE</span>
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Agency Feature Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#0b0b10] border border-[#22222a] rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00fffc]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00fffc]/10 border border-[#00fffc]/30 text-[#00fffc] text-xs font-bold uppercase tracking-widest">
                  VIONSYS DIGITAL STUDIO
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Design for Growth, Engineered to Dominate.
                </h3>

                <p className="text-sm text-[#939393] leading-relaxed">
                  Operating with global standards, our VIONSYS team works at the intersection of creative brilliance and measurable business return.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    "Over Two Decades of Digital Excellence",
                    "Wix Studio & Modern Web Certified",
                    "Global Technology & Digital Marketing Leader",
                    "Rapid 3-Day Project Response Window",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-[#d6dcdc]">
                      <svg className="h-4 w-4 text-[#00fffc] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
