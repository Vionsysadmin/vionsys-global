import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  const reviews = [
    {
      author: "CEO",
      role: "B2B SaaS Company",
      company: "United Kingdom",
      stars: 5,
      quote:
        "We had a strong product and a weak story. Vionsys Global fixed that in 90 days. The brand clarity we have now makes every sales conversation shorter and every marketing pound go further.",
    },
    {
      author: "FOUNDER",
      role: "IT Services Company",
      company: "United States",
      stars: 5,
      quote:
        "I've worked with three digital marketing agencies in the past four years. Vionsys Global is the first one that told us our brand wasn't ready before they touched a single campaign. They were right. The work we did on positioning first made everything else work.",
    },
    {
      author: "CMO",
      role: "FinTech Company",
      company: "United Arab Emirates",
      stars: 5,
      quote:
        "Our website was ranking. Our brand wasn't being remembered. There's a difference. Vionsys Global understood that difference from the first call.",
    },
    {
      author: "CO-FOUNDER",
      role: "IT Consulting Firm",
      company: "India Expanding to USA",
      stars: 5,
      quote:
        "We were invisible in the US market despite having strong delivery credentials. The positioning work Vionsys Global did gave us a story the American market could actually believe. Six months later, we had three enterprise conversations in the pipeline we would never have had before.",
    },
    {
      author: "MARKETING DIRECTOR",
      role: "EdTech Company",
      company: "Australia",
      stars: 5,
      quote:
        "The team understands B2B in a way most brand agencies do not. They know how the buying cycle works. They know what a CMO needs to hear before they trust an agency. And they know how to build a brand that earns that trust.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-white border-t border-[#dce2e5] relative overflow-hidden">
      <div className="glow-orb-cyan top-1/2 left-1/4 w-[500px] h-[350px] -translate-y-1/2" />

      <div className="container-ny7 relative z-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="ny7-tag justify-center">
            <span>[REVIEWS • 5.0 ★]</span>
          </div>
          <h2 className="ny7-h2">
            What Clients Say
          </h2>
          <p className="ny7-body text-sm sm:text-base">
            The best measure of our work is what clients say after the engagement ends. These experiences reflect the impact of stronger positioning, clearer messaging, and brands built to win trust in competitive markets.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 100}>
              <div className="h-full bg-[#f7f8f9] border border-[#dce2e5] hover:border-[#165b6d]/50 chamfer-md p-8 transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_14px_32px_rgba(17,45,56,0.07)] group flex flex-col justify-between">
                <div className="space-y-4">
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(rev.stars)].map((_, i) => (
                      <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-sm sm:text-base text-[#112d38] leading-relaxed italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 border-t border-[#dce2e5] mt-6 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-[#112d38] group-hover:text-[#165b6d] transition-colors duration-300">
                      {rev.author}
                    </h4>
                    <p className="text-[11px] text-[#667880] uppercase tracking-wider mt-0.5">
                      {rev.role} • {rev.company}
                    </p>
                  </div>

                  <div className="h-8 w-8 chamfer-sm bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
