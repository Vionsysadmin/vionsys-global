import { Section } from "@/components/layout/Section";

export function FirmGlimpse() {
  const stats = [
    {
      value: "200+",
      label: "TRUSTED CUSTOMERS",
      detail: "Across 15+ major industry sectors",
    },
    {
      value: "100%",
      label: "CUSTOMERS SATISFACTION",
      detail: "Dedicated long-term client retention",
    },
    {
      value: "20+",
      label: "YEARS IN BUSINESS",
      detail: "Two decades of VIONSYS agency leadership",
    },
    {
      value: "3-Day",
      label: "RESPONSE TIME",
      detail: "Agile sprints and rapid turnaround",
    },
  ];

  return (
    <Section
      id="firm-glimpse"
      showBackground={true}
      backgroundIntensity={0.5}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="lg"
    >
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <div className="ny7-tag justify-center">
          <span>BY THE NUMBERS</span>
        </div>
        <h2 className="ny7-h2">
          A Glimpse into Our Firm
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          Quantifiable impact built through precision, creative mastery, and client dedication.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="bg-[#0b0b0f] border border-[#222228] hover:border-[#00fffc]/50 rounded-2xl p-8 text-center transition-all group hover:-translate-y-1"
          >
            <div className="text-4xl sm:text-5xl font-black text-white group-hover:text-[#00fffc] transition-colors mb-3 tracking-tight font-mono">
              {s.value}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#00fffc] mb-2">
              {s.label}
            </div>
            <div className="text-xs text-[#71717a]">
              {s.detail}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}