import Link from "next/link";

const industries = [
  {
    tag: "INDUSTRY 1",
    name: "INDUSTRIAL",
    desc: "Manufacturing, supply chain logistics, building materials, and heavy construction equipment.",
    clients: "Tri State Material Handling, Sage Builders, United Builders",
  },
  {
    tag: "INDUSTRY 2",
    name: "REAL ESTATE",
    desc: "Luxury residential developments, property management firms, and commercial brokerages.",
    clients: "MW Apartments, AZ FlexiLiving, The Shoals",
  },
  {
    tag: "INDUSTRY 3",
    name: "HEALTHCARE",
    desc: "Physical therapy clinics, psychiatric practices, dental centers, and specialized care providers.",
    clients: "Van Derhoof Physical Therapy, Sage Psychiatric, WellPart",
  },
  {
    tag: "INDUSTRY 4",
    name: "HOSPITALITY",
    desc: "Fine dining restaurants, food truck catering, boutique hotels, and nightlife experiences.",
    clients: "Farm Truck Catering, La Dolce Vita, Del Fiore Market",
  },
  {
    tag: "INDUSTRY 5",
    name: "E-COMMERCE",
    desc: "Direct-to-consumer lifestyle brands, specialty food stores, and omnichannel retail platforms.",
    clients: "Knickerbocker, MLC Fashion, Twain's Grains",
  },
  {
    tag: "INDUSTRY 6",
    name: "NON-PROFIT",
    desc: "Community organizations, cultural foundations, and mission-driven institutions.",
    clients: "Souls Not For Sale, Lungta, Proximate Learning",
  },
];

export function Industries() {
  return (
    <section className="py-24 sm:py-32 bg-[#060609] border-t border-white/10 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="glow-orb-cyan top-1/2 left-1/3 w-[600px] h-[400px] -translate-y-1/2" />

      <div className="container-ny7 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="ny7-tag">
              <span>SPECIALIZED SECTORS</span>
            </div>
            <h2 className="ny7-h2">
              Industry-Specific Expertise, Results-Driven Strategy
            </h2>
            <p className="ny7-body text-sm sm:text-base">
              We understand the nuances and compliance standards of distinct industries, creating tailored web architectures that outperform the competition.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="btn-ny7-outline self-start md:self-auto whitespace-nowrap"
          >
            <span>SEE ALL INDUSTRIES</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind) => (
            <div
              key={ind.name}
              className="bg-[#0b0b0f] border border-[#1f1f26] hover:border-[#00fffc]/50 rounded-2xl p-7 transition-all duration-300 group flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#00fffc] bg-[#00fffc]/10 px-3 py-1 rounded-full border border-[#00fffc]/20">
                    {ind.tag}
                  </span>
                  <div className="h-1.5 w-1.5 rounded-full bg-white/20 group-hover:bg-[#00fffc] transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 tracking-wide uppercase group-hover:text-[#00fffc] transition-colors">
                  {ind.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#939393] leading-relaxed mb-6">
                  {ind.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="text-[11px] text-[#71717a] font-medium uppercase tracking-wider mb-1">
                  Representative Clients
                </div>
                <div className="text-xs text-white/80 font-medium">
                  {ind.clients}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
