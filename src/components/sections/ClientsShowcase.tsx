import { Section } from "@/components/layout/Section";

const clients = [
  "UK IoT Connectivity",
  "Smart Park Urban Mobility",
  "Global D2C Health",
  "Modest Fashion Commerce",
  "OmniNode 5G",
  "Fusion Software Institute",
  "Enterprise WMS",
  "PQRS AI Automation",
  "Unified HRMS",
  "Connected Fleet Platform",
  "Salesforce Onboarding",
  "Pump Service Automation",
];

const featuredProjects = [
  {
    title: "Building Search & AI Visibility for a UK IoT Provider",
    category: "SEO, AEO & AI VISIBILITY",
    industry: "IoT & Telecommunications",
    metric: "+80.9% Organic Traffic",
    description:
      "Executed a targeted SEO, Answer Engine Optimization (AEO), and GEO strategy that tripled referring domains, boosted rankings, and generated inbound leads.",
    href: "https://www.vionsys.com/case-studies/building-search-and-ai-visibility-for-a-uk-iot-connectivity-provider",
  },
  {
    title: "Smart Urban Parking & Digital Enforcement Platform",
    category: "GOVTECH & DIGITAL MOBILITY",
    industry: "Public Infrastructure",
    metric: "End-to-End Automation",
    description:
      "Built a digital urban parking management platform featuring QR-code mobile payment flows, officer citation apps, and a central administration console.",
    href: "https://www.vionsys.com/case-studies/a-smart-urban-parking-and-digital-enforcement-platform",
  },
  {
    title: "Modest Fashion E-Commerce Platform & CRM",
    category: "E-COMMERCE & RETAIL",
    industry: "Fashion & D2C Retail",
    metric: "Integrated Commerce",
    description:
      "Designed and engineered a direct-to-consumer online fashion store with integrated payments, automated shipping coordination, and a customized CRM.",
    href: "https://www.vionsys.com/case-studies/fashion-ecommerce-platform-development",
  },
  {
    title: "How Vionsys AI Transformed a Global D2C Health Brand",
    category: "AI & D2C TRANSFORMATION",
    industry: "Healthcare & Wellness",
    metric: "AI-Powered Growth",
    description:
      "Transitioned a global D2C health brand from rented channels to owned digital infrastructure powered by Vionsys AI workflows and growth strategy.",
    href: "https://www.vionsys.com/case-studies/how-vionsys-ai-transformed-a-global-d2c-health-brand",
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
          <span>VIONSYS CASE STUDIES</span>
        </div>
        <h2 className="ny7-h2">
          Trusted by Visionary Brands Worldwide
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          Transformation proven through measurable outcomes — explore how Vionsys engineers growth across industries.
        </p>
      </div>

      {/* Infinite Logo / Client Marquee */}
      <div className="relative w-full overflow-hidden py-4 border-y border-border-faint bg-surface-muted">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {clients.concat(clients).map((name, i) => (
            <div
              key={i}
              className="flex items-center gap-4 text-sm sm:text-base font-bold uppercase tracking-[0.2em] text-muted-subtle hover:text-accent transition-colors cursor-default"
            >
              <span>{name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent/40" />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Vionsys Case Studies */}
      <div className="mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border hover:border-accent/40 rounded-2xl p-8 transition-all group flex flex-col justify-between shadow-sm dark:shadow-none"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    {proj.category}
                  </span>
                  <span className="text-xs font-bold text-foreground bg-foreground/10 px-3 py-1 rounded-full border border-border-subtle shrink-0">
                    {proj.metric}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors mb-2">
                  {proj.title}
                </h3>

                <p className="text-sm text-muted leading-relaxed mb-6">
                  {proj.description}
                </p>
              </div>

              <div className="pt-4 border-t border-border-faint flex items-center justify-between">
                <span className="text-xs text-muted-subtle uppercase tracking-wider font-semibold">
                  {proj.industry}
                </span>
                <a
                  href={proj.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold uppercase tracking-widest text-accent group-hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>VIEW CASE STUDY</span>
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://www.vionsys.com/case-studies"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ny7-outline"
          >
            <span>VIEW ALL CASE STUDIES</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>
    </Section>
  );
}
