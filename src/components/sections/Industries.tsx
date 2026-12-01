import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const industries = [
  {
    tag: "SECTOR 01",
    name: "B2B SAAS",
    desc: "Positioning, messaging architecture, and category differentiation for high-growth software companies competing globally.",
    clients: "UK, USA & Australia Enterprise SaaS",
    badge: "bg-cyan-50 text-cyan-800 border-cyan-200",
    dot: "bg-cyan-500",
  },
  {
    tag: "SECTOR 02",
    name: "IT SERVICES & CONSULTING",
    desc: "Turning technical delivery credentials into credible, high-trust brand narratives for global enterprise buyers.",
    clients: "USA & India-to-Global Consulting Firms",
    badge: "bg-indigo-50 text-indigo-800 border-indigo-200",
    dot: "bg-indigo-500",
  },
  {
    tag: "SECTOR 03",
    name: "FINTECH",
    desc: "Building brand authority and market recognition in complex, regulated financial ecosystems across global hubs.",
    clients: "UAE, UK & North American FinTechs",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    dot: "bg-emerald-500",
  },
  {
    tag: "SECTOR 04",
    name: "EDTECH",
    desc: "Full-funnel demand generation, editorial authority, and clear positioning tailored to enterprise and institutional buyers.",
    clients: "Australian & Global EdTech Leaders",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    dot: "bg-amber-500",
  },
  {
    tag: "CAPABILITY 05",
    name: "GLOBAL EXPANSION",
    desc: "Helping India-headquartered technology and consulting companies build stories the US, UK, UAE, and Australian markets trust.",
    clients: "$2M – $200M Revenue B2B Companies",
    badge: "bg-sky-50 text-sky-800 border-sky-200",
    dot: "bg-sky-500",
  },
  {
    tag: "CAPABILITY 06",
    name: "GEO & AI SEARCH",
    desc: "Generative Engine Optimisation ensuring your brand is cited in ChatGPT, Perplexity, Gemini, and Claude before buyers visit your site.",
    clients: "Technical SEO + AI Visibility Programmes",
    badge: "bg-teal-50 text-teal-800 border-teal-200",
    dot: "bg-teal-500",
  },
];

export function Industries() {
  return (
    <section className="py-24 sm:py-32 bg-white border-t border-[#dce2e5] relative overflow-hidden">
      {/* Subtle mist glow */}
      <div className="glow-orb-cyan top-1/2 left-1/3 w-[600px] h-[400px] -translate-y-1/2" />

      <div className="container-ny7 relative z-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="ny7-tag">
              <span>[WHO WE WORK WITH]</span>
            </div>
            <h2 className="ny7-h2">
              Built for B2B Founders &amp; CMOs Across Four Continents
            </h2>
            <p className="ny7-body text-sm sm:text-base">
              We work with B2B companies between \$2M and \$200M in revenue in the USA, UAE, UK, and Australia — as well as India-headquartered firms expanding globally.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="btn-ny7-outline group self-start md:self-auto whitespace-nowrap"
          >
            <span>OUR PORTFOLIO OF SUCCESS</span>
            <svg className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <Reveal key={ind.name} delay={(idx % 3) * 90}>
              <div className="h-full bg-[#f7f8f9] border border-[#dce2e5] hover:border-[#165b6d]/60 chamfer-md p-7 transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgba(17,45,56,0.08)]">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[11px] font-bold uppercase tracking-[0.2em] px-3 py-1 chamfer-sm border ${ind.badge}`}>
                      {ind.tag}
                    </span>
                    <div className={`h-2 w-2 rounded-full opacity-75 group-hover:opacity-100 transition-opacity duration-300 ${ind.dot}`} />
                  </div>

                  <h3 className="text-xl font-bold text-[#112d38] mb-3 tracking-wide uppercase group-hover:text-[#165b6d] transition-colors duration-300">
                    {ind.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4b5e66] leading-relaxed mb-6">
                    {ind.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#dce2e5]">
                  <div className="text-[11px] text-[#667880] font-medium uppercase tracking-wider mb-1">
                    Representative Clients
                  </div>
                  <div className="text-xs text-[#112d38] font-medium">
                    {ind.clients}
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
