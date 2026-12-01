import { Reveal } from "@/components/ui/Reveal";

export function FirmGlimpse() {
  const stats = [
    {
      value: "80+",
      label: "BRAND & MARKETING EXPERTS",
      detail: "Practitioners across Pune, USA & Dubai",
      gradient: "from-[#0e7490] to-[#06b6d4]",
      labelColor: "text-cyan-700",
    },
    {
      value: "52",
      label: "ENTERPRISE CLIENTS",
      detail: "B2B SaaS, IT, FinTech & EdTech leaders",
      gradient: "from-[#2563eb] to-[#6366f1]",
      labelColor: "text-indigo-700",
    },
    {
      value: "90+",
      label: "CLIENT RETENTION RATE",
      detail: "Campaigns built on clear brand strategy",
      gradient: "from-[#059669] to-[#10b981]",
      labelColor: "text-emerald-700",
    },
    {
      value: "3",
      label: "GLOBAL OFFICES",
      detail: "Pune • United States • Dubai",
      gradient: "from-[#d97706] to-[#f59e0b]",
      labelColor: "text-amber-700",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#f7f8f9] border-t border-[#dce2e5] relative overflow-hidden">
      <div className="glow-orb-blue bottom-0 right-1/4 w-[500px] h-[300px]" />

      <div className="container-ny7 relative z-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="ny7-tag justify-center">
            <span>[BY THE NUMBERS]</span>
          </div>
          <h2 className="ny7-h2">
            The Scale Behind Vionsys Global
          </h2>
          <p className="ny7-body text-sm sm:text-base">
            The numbers behind Vionsys Global reflect the scale of our expertise, the strength of our client relationships, and our commitment to delivering measurable business growth across industries and regions.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, idx) => (
            <Reveal key={idx} delay={idx * 90}>
              <div className="h-full bg-white border border-[#dce2e5] hover:border-[#0e7490]/50 chamfer-md p-8 text-center transition-[border-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_14px_32px_rgba(17,45,56,0.08)] relative overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${s.gradient}`} />
                <div className={`text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r ${s.gradient} mb-3 tracking-tight font-mono`}>
                  {s.value}
                </div>
                <div className={`text-xs font-bold uppercase tracking-[0.2em] ${s.labelColor} mb-2`}>
                  {s.label}
                </div>
                <div className="text-xs text-[#667880]">
                  {s.detail}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
