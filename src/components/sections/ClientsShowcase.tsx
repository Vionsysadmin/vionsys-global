import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

const clients = [
  "United States",
  "United Arab Emirates",
  "United Kingdom",
  "Australia",
  "Pune",
  "Dubai",
  "B2B SaaS",
  "IT Services",
  "FinTech",
  "EdTech",
  "Brand Strategy",
  "GEO & AI Search",
];

const featuredProjects = [
  {
    title: "B2B SaaS Brand Clarity",
    category: "BRAND STRATEGY & POSITIONING",
    industry: "United Kingdom • B2B SaaS",
    metric: "90-Day Turnaround",
    description:
      "Transformed a strong product with a weak story into a clear, high-converting brand narrative that shortened sales cycles and multiplied marketing ROI.",
  },
  {
    title: "IT Services Market Positioning",
    category: "POSITIONING BEFORE CAMPAIGNS",
    industry: "United States • IT Services",
    metric: "Pipeline Acceleration",
    description:
      "Rebuilt brand positioning before touching a single paid campaign — turning technical capability into an obvious choice for enterprise buyers.",
  },
  {
    title: "FinTech Brand Recognition",
    category: "MARKET PRESENCE & AUTHORITY",
    industry: "United Arab Emirates • FinTech",
    metric: "Memorable Authority",
    description:
      "Moved beyond search rankings to build lasting brand recognition in the conversations, inboxes, and AI queries where FinTech buyers evaluate partners.",
  },
  {
    title: "Global US Market Expansion",
    category: "GLOBAL EXPANSION STRATEGY",
    industry: "India Expanding to USA • IT Consulting",
    metric: "3 Enterprise Deals in Pipeline",
    description:
      "Crafted a credible US-market positioning narrative for an India-headquartered consulting firm, unlocking three enterprise pipeline conversations in six months.",
  },
];

export function ClientsShowcase() {
  return (
    <section className="py-20 sm:py-28 bg-[#f7f8f9] relative overflow-hidden border-t border-[#dce2e5]">
      <div className="container-ny7 mb-12">
        <Reveal className="text-center max-w-2xl mx-auto space-y-3">
          <div className="ny7-tag justify-center">
            <span>[SELECTED WORK]</span>
          </div>
          <h2 className="ny7-h2">
            Our Portfolio of Success
          </h2>
          <p className="ny7-body text-sm sm:text-base">
            A brand lives in the gap between what you do and what people believe about you. Our work closes that gap.
          </p>
        </Reveal>
      </div>

      {/* Infinite Logo / Client Marquee */}
      <div className="relative w-full overflow-hidden py-4 border-y border-[#dce2e5] bg-white">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {clients.concat(clients).map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-4 text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#667880] hover:text-[#165b6d] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-default"
            >
              <span>{name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#165b6d]/50" />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Project Cards */}
      <div className="container-ny7 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((proj, idx) => (
            <Reveal key={idx} delay={(idx % 2) * 100}>
              <div className="h-full bg-white border border-[#dce2e5] hover:border-[#165b6d]/50 chamfer-md p-8 transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_14px_34px_rgba(17,45,56,0.08)] group flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0e7490]">
                      {proj.category}
                    </span>
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 chamfer-sm border border-emerald-200">
                      {proj.metric}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#112d38] group-hover:text-[#165b6d] transition-colors duration-300 mb-2">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-[#4b5e66] leading-relaxed mb-6">
                    {proj.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#dce2e5] flex items-center justify-between">
                  <span className="text-xs text-[#667880] uppercase tracking-wider font-semibold">
                    {proj.industry}
                  </span>
                  <Link
                    href="/portfolio"
                    className="text-xs font-bold uppercase tracking-widest text-[#165b6d] group-hover:text-[#112d38] inline-flex items-center gap-1.5 transition-colors duration-300"
                  >
                    <span>VIEW CASE STUDY</span>
                    <svg className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
