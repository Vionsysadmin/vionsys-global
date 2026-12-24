import { Section } from "@/components/layout/Section";

export function FirmGlimpse() {
  const stats = [
    {
      value: "60+",
      label: "TRUSTED CLIENTS",
      detail: "Serving businesses across 15+ industry sectors.",
    },
    {
      value: "100%",
      label: "CLIENT SATISFACTION",
      detail: "Focused on building lasting client relationships.",
    },
    {
      value: "07+",
      label: "YEARS OF EXPERIENCE",
      detail: "Bringing two decades of digital expertise to every project.",
    },
    {
      value: "3 DAYS",
      label: "PROJECT RESPONSE WINDOW",
      detail: "Keeping communication clear and project discussions moving.",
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
          <span>Our Growth at a Glance</span>
        </div>
        <h2 className="ny7-h2">
          The Numbers Behind Our Journey
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          A track record built on creative expertise, lasting partnerships and a commitment to delivering quality digital solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="bg-surface border border-border hover:border-accent/50 rounded-2xl p-8 text-center transition-all group hover:-translate-y-1 shadow-sm dark:shadow-none"
          >
            <div className="text-4xl sm:text-5xl font-black text-foreground group-hover:text-accent transition-colors mb-3 tracking-tight font-mono">
              {s.value}
            </div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
              {s.label}
            </div>
            <div className="text-xs text-muted-subtle">
              {s.detail}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}