"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

interface ServiceItem {
  letter: string;
  title: string;
  description: string;
  href: string;
  svgType: "fiber" | "network" | "shield" | "geometry" | "circuit" | "aperture";
  badgeClass: string;
  accentBarClass: string;
  hoverTitleClass: string;
}

const services: ServiceItem[] = [
  {
    letter: "01",
    title: "BRAND IDENTITY",
    description:
      "The most underestimated asset in B2B. Not the logo — the system of signals that makes your brand recognisable before a single word is read. We build the visual and verbal identity that gives buyers a reason to pay attention.",
    href: "/services#brand-identity",
    svgType: "geometry",
    badgeClass: "bg-cyan-50 text-cyan-800 border-cyan-200",
    accentBarClass: "from-cyan-500 to-teal-500",
    hoverTitleClass: "group-hover:text-cyan-700",
  },
  {
    letter: "02",
    title: "BRAND STRATEGY",
    description:
      "The answer to the question every buyer asks before they contact you: why you, and not someone else? We develop the positioning, messaging architecture, and competitive differentiation that turns a capable company into an obvious choice.",
    href: "/services#brand-strategy",
    svgType: "fiber",
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    accentBarClass: "from-indigo-500 to-blue-600",
    hoverTitleClass: "group-hover:text-indigo-700",
  },
  {
    letter: "03",
    title: "MARKET PRESENCE",
    description:
      "A brand with no presence is a private conviction. We build the content, search visibility, and digital authority that put your brand in front of buyers on Google, in AI search results, and in the editorial channels your industry reads.",
    href: "/services#market-presence",
    svgType: "circuit",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    accentBarClass: "from-emerald-500 to-teal-500",
    hoverTitleClass: "group-hover:text-emerald-700",
  },
  {
    letter: "04",
    title: "BRAND GROWTH",
    description:
      "When the brand is clear, growth compounds. We run the marketing — content programmes, demand generation, paid media — that accelerates a brand that is already ready to grow. We do not run campaigns for brands that are not ready.",
    href: "/services#brand-growth",
    svgType: "network",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    accentBarClass: "from-amber-500 to-orange-500",
    hoverTitleClass: "group-hover:text-amber-700",
  },
];

function CardBackgroundGraphic({ type }: { type: ServiceItem["svgType"] }) {
  if (type === "fiber") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="fiberGlow" cx="50%" cy="0%" r="90%">
            <stop offset="0%" stopColor="#7ba6b8" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#165b6d" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#fiberGlow)" />
        {[
          { x1: 20, y1: 0, x2: 30, y2: 130, r: 2.5, op: 0.55 },
          { x1: 45, y1: 0, x2: 50, y2: 85, r: 2, op: 0.45 },
          { x1: 70, y1: 0, x2: 85, y2: 170, r: 3.5, op: 0.65 },
          { x1: 95, y1: 0, x2: 110, y2: 115, r: 2.5, op: 0.5 },
          { x1: 120, y1: 0, x2: 135, y2: 195, r: 3.5, op: 0.7 },
          { x1: 145, y1: 0, x2: 155, y2: 140, r: 2, op: 0.5 },
          { x1: 170, y1: 0, x2: 190, y2: 215, r: 4, op: 0.75 },
          { x1: 195, y1: 0, x2: 210, y2: 125, r: 2.5, op: 0.55 },
          { x1: 220, y1: 0, x2: 235, y2: 185, r: 3.5, op: 0.65 },
          { x1: 245, y1: 0, x2: 260, y2: 150, r: 2, op: 0.5 },
          { x1: 270, y1: 0, x2: 295, y2: 220, r: 4, op: 0.7 },
          { x1: 295, y1: 0, x2: 310, y2: 135, r: 2.5, op: 0.55 },
          { x1: 320, y1: 0, x2: 345, y2: 175, r: 3, op: 0.6 },
          { x1: 345, y1: 0, x2: 360, y2: 105, r: 2, op: 0.45 },
          { x1: 370, y1: 0, x2: 385, y2: 160, r: 3, op: 0.55 },
        ].map((item, idx) => (
          <g key={idx}>
            <path
              d={`M ${item.x1} ${item.y1} Q ${(item.x1 + item.x2) / 2} ${(item.y1 + item.y2) / 2} ${item.x2} ${item.y2}`}
              stroke="#165b6d"
              strokeWidth="0.9"
              strokeOpacity={item.op * 0.55}
            />
            <circle cx={item.x2} cy={item.y2} r={item.r} fill="#165b6d" fillOpacity={item.op} />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "circuit") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7ba6b8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="400" height="340" fill="url(#circuitGrad)" />
        <g stroke="#165b6d" strokeWidth="1.2" strokeOpacity="0.35" fill="none">
          <path d="M 0 50 L 140 50 L 180 90 L 320 90 L 350 60 L 400 60" />
          <path d="M 0 80 L 120 80 L 160 120 L 260 120 L 290 90 L 400 90" />
          <path d="M 0 110 L 90 110 L 140 160 L 220 160 L 250 130 L 400 130" />
          <path d="M 180 90 L 180 170 L 210 200 L 400 200" strokeWidth="0.8" strokeOpacity="0.25" />
          <path d="M 320 90 L 320 170 L 360 210 L 400 210" strokeWidth="0.8" strokeOpacity="0.25" />
        </g>
        {[
          { cx: 140, cy: 50 },
          { cx: 180, cy: 90 },
          { cx: 320, cy: 90 },
          { cx: 350, cy: 60 },
          { cx: 120, cy: 80 },
          { cx: 160, cy: 120 },
          { cx: 260, cy: 120 },
          { cx: 290, cy: 90 },
        ].map((via, idx) => (
          <g key={idx}>
            <circle cx={via.cx} cy={via.cy} r="4" fill="#ffffff" stroke="#165b6d" strokeWidth="1.2" />
            <circle cx={via.cx} cy={via.cy} r="1.8" fill="#165b6d" />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "network") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="netGlow" cx="80%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#7ba6b8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#netGlow)" />
        <g stroke="#165b6d" strokeWidth="0.8" strokeOpacity="0.3">
          <line x1="280" y1="40" x2="340" y2="70" />
          <line x1="280" y1="40" x2="220" y2="90" />
          <line x1="340" y1="70" x2="310" y2="140" />
          <line x1="220" y1="90" x2="270" y2="160" />
          <line x1="310" y1="140" x2="270" y2="160" />
          <line x1="270" y1="160" x2="360" y2="190" />
        </g>
        <circle cx="280" cy="110" r="45" stroke="#165b6d" strokeWidth="0.6" strokeOpacity="0.2" strokeDasharray="3 3" />
        <circle cx="280" cy="110" r="85" stroke="#165b6d" strokeWidth="0.6" strokeOpacity="0.15" strokeDasharray="4 4" />
        {[
          { cx: 280, cy: 40, r: 3.5 },
          { cx: 340, cy: 70, r: 3 },
          { cx: 220, cy: 90, r: 4 },
          { cx: 310, cy: 140, r: 3.5 },
          { cx: 270, cy: 160, r: 4.5 },
        ].map((n, i) => (
          <circle key={i} cx={n.cx} cy={n.cy} r={n.r} fill="#165b6d" fillOpacity="0.65" />
        ))}
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#165b6d" strokeWidth="0.7" strokeOpacity="0.22">
          <polygon points="260,30 290,48 290,82 260,100 230,82 230,48" />
          <polygon points="320,65 350,83 350,117 320,135 290,117 290,83" />
          <polygon points="260,100 290,118 290,152 260,170 230,152 230,118" />
          <polygon points="200,65 230,83 230,117 200,135 170,117 170,83" />
        </g>
        <path
          d="M 50 160 L 130 160 L 150 130 L 170 190 L 190 145 L 210 170 L 230 160 L 380 160"
          stroke="#165b6d"
          strokeWidth="1.6"
          strokeOpacity="0.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "geometry") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="#165b6d" strokeWidth="0.9" strokeOpacity="0.32">
          <polygon points="280,30 360,75 360,170 280,215 200,170 200,75" />
          <line x1="280" y1="30" x2="280" y2="125" />
          <line x1="360" y1="75" x2="280" y2="125" />
          <line x1="360" y1="170" x2="280" y2="125" />
          <line x1="280" y1="215" x2="280" y2="125" />
          <line x1="200" y1="170" x2="280" y2="125" />
          <line x1="200" y1="75" x2="280" y2="125" />
          <circle cx="280" cy="125" r="45" stroke="#165b6d" strokeWidth="0.6" strokeOpacity="0.25" strokeDasharray="2 3" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-[opacity,transform] duration-700 ease-out scale-100 group-hover:scale-105"
      viewBox="0 0 400 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke="#165b6d" strokeWidth="0.8" strokeOpacity="0.3">
        <circle cx="280" cy="95" r="25" />
        <circle cx="280" cy="95" r="50" strokeDasharray="3 3" />
        <circle cx="280" cy="95" r="75" strokeOpacity="0.2" />
        <circle cx="280" cy="95" r="105" strokeDasharray="4 4" strokeOpacity="0.15" />
      </g>
      <g stroke="#165b6d" strokeWidth="1" strokeOpacity="0.45">
        <line x1="270" y1="95" x2="290" y2="95" />
        <line x1="280" y1="85" x2="280" y2="105" />
      </g>
    </svg>
  );
}

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-24 bg-[#f7f8f9] relative overflow-hidden">
      {/* Subtle cool-mist ambient lighting */}
      <div className="glow-orb-cyan top-1/4 -right-32 w-[550px] h-[550px]" />
      <div className="glow-orb-blue bottom-1/4 -left-32 w-[550px] h-[550px]" />

      <div className="container-ny7 relative z-10">
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="ny7-tag justify-center">
            <span>[WHAT WE BUILD]</span>
          </div>
          <h2 className="ny7-h2 text-balance">
            Everything we do starts with one question: does your brand deserve the business you&apos;re trying to win?
          </h2>
          <p className="ny7-body text-sm sm:text-base">
            A brand lives in the gap between what you do and what people believe about you. Our work closes that gap.
          </p>
        </Reveal>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <Reveal key={service.letter} delay={(idx % 2) * 90}>
              <Link
                href={service.href}
                className="group block h-full chamfer-frame shadow-[0_2px_14px_rgba(17,45,56,0.03)] hover:shadow-[0_12px_30px_rgba(17,45,56,0.08)]"
              >
                <div className="chamfer-frame-inner h-full min-h-[168px] flex flex-col justify-between p-6 relative overflow-hidden">
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accentBarClass} opacity-80 group-hover:opacity-100 transition-opacity duration-300`} />
                  <CardBackgroundGraphic type={service.svgType} />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/95 pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className={`text-xs font-bold px-2.5 py-1 chamfer-sm border tracking-widest ${service.badgeClass}`}>
                      {service.letter}
                    </span>
                    <span className={`text-xs font-bold text-[#667880] ${service.hoverTitleClass} transition-colors`}>↗</span>
                  </div>

                  <div className="relative z-10 pt-4">
                    <h3 className={`text-xs font-bold uppercase tracking-[0.14em] text-[#112d38] ${service.hoverTitleClass} transition-colors mb-1.5`}>
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#4b5e66] leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
