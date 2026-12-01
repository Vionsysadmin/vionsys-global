import Link from "next/link";
import { Section } from "@/components/layout/Section";

const clients = [
  "Del Fiore Italian Market",
  "Tri State Material Handling",
  "MW Apartments",
  "Van Derhoof Physical Therapy",
  "Sage Builders",
  "Farm Truck Catering",
  "Vaulta Systems",
  "Knickerbocker",
  "Skylar Hope Design",
  "LPS Group",
  "Two Suns of Georgia",
  "Silver District Productions",
  "Beast to Beauty",
  "Full Circle K9",
  "Summer Screening",
  "Dufunk Magazine",
];

const featuredProjects = [
  {
    title: "Del Fiore Italian Market",
    category: "E-COMMERCE & SPECIALTY FOOD",
    industry: "Hospitality & Retail",
    metric: "+85% Online Orders",
    description: "Full e-commerce platform and brand redesign for an iconic New York Italian specialty market.",
  },
  {
    title: "Tri State Material Handling",
    category: "INDUSTRIAL & SUPPLY CHAIN",
    industry: "Industrial Manufacturing",
    metric: "3x Qualified Inquiries",
    description: "Enterprise catalog architecture and B2B lead generation engine for regional industrial operations.",
  },
  {
    title: "MW Apartments",
    category: "REAL ESTATE & LEASING",
    industry: "Property Development",
    metric: "100% Units Leased",
    description: "High-end luxury apartment leasing portal with interactive floor plans and resident onboarding.",
  },
  {
    title: "Van Derhoof Physical Therapy",
    category: "HEALTHCARE & WELLNESS",
    industry: "Medical Practice",
    metric: "Top 3 Google Ranking",
    description: "HIPAA-aligned patient scheduling portal with local SEO dominance across multiple boroughs.",
  },
];

export function ClientsShowcase() {
  return (
    <Section
      id="clients"
      showBackground={true}
      backgroundIntensity={0.5}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="lg"
    >
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <div className="ny7-tag justify-center">
          <span>OUR CLIENTS</span>
        </div>
        <h2 className="ny7-h2">
          Trusted by Visionary Brands Nationwide
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          From local New York landmarks to national industrial leaders, we craft digital platforms that convert.
        </p>
      </div>

      {/* Infinite Logo / Client Marquee */}
      <div className="relative w-full overflow-hidden py-4 border-y border-white/5 bg-[#08080c]">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {clients.concat(clients).map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-4 text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-[#71717a] hover:text-[#00fffc] transition-colors cursor-default"
            >
              <span>{name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#00fffc]/40" />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Project Cards */}
      <div className="mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-[#0c0c11] border border-[#222228] hover:border-[#00fffc]/40 rounded-2xl p-8 transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#00fffc]">
                    {proj.category}
                  </span>
                  <span className="text-xs font-bold text-white bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    {proj.metric}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white group-hover:text-[#00fffc] transition-colors mb-2">
                  {proj.title}
                </h3>

                <p className="text-sm text-[#939393] leading-relaxed mb-6">
                  {proj.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-[#71717a] uppercase tracking-wider font-semibold">
                  {proj.industry}
                </span>
                <Link
                  href="/portfolio"
                  className="text-xs font-bold uppercase tracking-widest text-[#00fffc] group-hover:text-white inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>VIEW CASE STUDY</span>
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}