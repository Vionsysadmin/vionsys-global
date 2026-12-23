"use client";

import Link from "next/link";
import { Section } from "@/components/layout/Section";

interface ServiceItem {
  letter: "A" | "B" | "C" | "D" | "E";
  title: string;
  description: string;
  href: string;
  svgType: "fiber" | "network" | "shield" | "geometry" | "circuit" | "aperture";
}

const services: ServiceItem[] = [
  {
    letter: "A",
    title: "WEB DESIGN",
    description: "Sleek, responsive websites that reflect your brand and enhance user experience.",
    href: "/services/web-design",
    svgType: "fiber",
  },
  {
    letter: "B",
    title: "DIGITAL MARKETING",
    description: "Targeted strategies that attract the right audience and drive conversions.",
    href: "/services/digital-marketing",
    svgType: "network",
  },
  {
    letter: "C",
    title: "WEBSITE DEVELOPMENT",
    description: "Fast, scalable websites built for performance and reliability.",
    href: "/services/website-development",
    svgType: "shield",
  },
  {
    letter: "D",
    title: "BRANDING & VISUAL IDENTITY",
    description: "Distinctive logos and visuals that make your brand recognizable.",
    href: "/services/branding",
    svgType: "geometry",
  },
  {
    letter: "E",
    title: "SEARCH ENGINE OPTIMIZATION (SEO)",
    description: "SEO strategies that improve rankings and make your business easier to find.",
    href: "/services/seo",
    svgType: "circuit",
  },
  // {
  //   letter: "F",
  //   title: "PROFESSIONAL PHOTOGRAPHY",
  //   description: "High-impact corporate, commercial, and portrait imagery powered by Vionsys Creative Studio.",
  //   href: "/services#photography",
  //   svgType: "aperture",
  // },
];

function CardBackgroundGraphic({ type }: { type: ServiceItem["svgType"] }) {
  if (type === "fiber") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="fiberGlow" cx="50%" cy="0%" r="90%">
            <stop offset="0%" stopColor="#ef8229" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#224fa3" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
          </radialGradient>
          <filter id="cyanBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="400" height="340" fill="url(#fiberGlow)" />
        {[
          { x1: 20, y1: 0, x2: 30, y2: 130, r: 2.5, op: 0.8 },
          { x1: 45, y1: 0, x2: 50, y2: 85, r: 2, op: 0.6 },
          { x1: 70, y1: 0, x2: 85, y2: 170, r: 3.5, op: 0.9 },
          { x1: 95, y1: 0, x2: 110, y2: 115, r: 2.5, op: 0.75 },
          { x1: 120, y1: 0, x2: 135, y2: 195, r: 3.5, op: 0.95 },
          { x1: 145, y1: 0, x2: 155, y2: 140, r: 2, op: 0.7 },
          { x1: 170, y1: 0, x2: 190, y2: 215, r: 4, op: 1 },
          { x1: 195, y1: 0, x2: 210, y2: 125, r: 2.5, op: 0.8 },
          { x1: 220, y1: 0, x2: 235, y2: 185, r: 3.5, op: 0.9 },
          { x1: 245, y1: 0, x2: 260, y2: 150, r: 2, op: 0.75 },
          { x1: 270, y1: 0, x2: 295, y2: 220, r: 4, op: 0.95 },
          { x1: 295, y1: 0, x2: 310, y2: 135, r: 2.5, op: 0.8 },
          { x1: 320, y1: 0, x2: 345, y2: 175, r: 3, op: 0.85 },
          { x1: 345, y1: 0, x2: 360, y2: 105, r: 2, op: 0.65 },
          { x1: 370, y1: 0, x2: 385, y2: 160, r: 3, op: 0.8 },
        ].map((item, idx) => (
          <g key={idx}>
            <path
              d={`M ${item.x1} ${item.y1} Q ${(item.x1 + item.x2) / 2} ${(item.y1 + item.y2) / 2} ${item.x2} ${item.y2}`}
              stroke="#ef8229"
              strokeWidth="0.85"
              strokeOpacity={item.op * 0.45}
            />
            <circle
              cx={item.x2}
              cy={item.y2}
              r={item.r}
              fill="#f3472e"
              fillOpacity={item.op}
              filter="url(#cyanBlur)"
            />
            <circle
              cx={item.x2}
              cy={item.y2}
              r={item.r * 0.5}
              fill="#ffffff"
              fillOpacity={item.op}
            />
          </g>
        ))}
        {[
          { cx: 60, cy: 50, r: 1.5, o: 0.5 },
          { cx: 125, cy: 90, r: 2, o: 0.7 },
          { cx: 160, cy: 65, r: 1.8, o: 0.6 },
          { cx: 220, cy: 80, r: 2.2, o: 0.8 },
          { cx: 280, cy: 55, r: 1.6, o: 0.6 },
          { cx: 335, cy: 95, r: 2, o: 0.7 },
          { cx: 175, cy: 170, r: 1.8, o: 0.5 },
          { cx: 250, cy: 140, r: 2.2, o: 0.75 },
        ].map((p, i) => (
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#ef8229" fillOpacity={p.o} filter="url(#cyanBlur)" />
        ))}
      </svg>
    );
  }

  if (type === "circuit") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3472e" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#224fa3" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
          </linearGradient>
          <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="400" height="340" fill="url(#circuitGrad)" />
        <g stroke="#ef8229" strokeWidth="1.2" strokeOpacity="0.45" fill="none">
          <path d="M 0 50 L 140 50 L 180 90 L 320 90 L 350 60 L 400 60" />
          <path d="M 0 80 L 120 80 L 160 120 L 260 120 L 290 90 L 400 90" />
          <path d="M 0 110 L 90 110 L 140 160 L 220 160 L 250 130 L 400 130" />
          <path d="M 180 90 L 180 170 L 210 200 L 400 200" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 320 90 L 320 170 L 360 210 L 400 210" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 60 50 L 60 0" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 240 50 L 240 0" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 370 60 L 370 0" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 120 80 L 120 0" strokeWidth="0.8" strokeOpacity="0.3" />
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
          { cx: 90, cy: 110 },
          { cx: 140, cy: 160 },
          { cx: 220, cy: 160 },
          { cx: 250, cy: 130 },
          { cx: 180, cy: 170 },
          { cx: 210, cy: 200 },
        ].map((via, idx) => (
          <g key={idx}>
            <circle cx={via.cx} cy={via.cy} r="4" fill="var(--surface)" stroke="#ef8229" strokeWidth="1.2" />
            <circle cx={via.cx} cy={via.cy} r="2" fill="#f3472e" filter="url(#circuitGlow)" />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "network") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="netGlow" cx="80%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#ef8229" stopOpacity="0.24" />
            <stop offset="60%" stopColor="#224fa3" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#netGlow)" />
        <g stroke="#ef8229" strokeWidth="0.8" strokeOpacity="0.38">
          <line x1="280" y1="40" x2="340" y2="70" />
          <line x1="280" y1="40" x2="220" y2="90" />
          <line x1="340" y1="70" x2="310" y2="140" />
          <line x1="220" y1="90" x2="270" y2="160" />
          <line x1="310" y1="140" x2="270" y2="160" />
          <line x1="270" y1="160" x2="360" y2="190" />
          <line x1="220" y1="90" x2="160" y2="130" />
          <line x1="160" y1="130" x2="190" y2="200" />
          <line x1="190" y1="200" x2="270" y2="160" />
        </g>
        <circle cx="280" cy="110" r="45" stroke="#224fa3" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="3 3" />
        <circle cx="280" cy="110" r="85" stroke="#ef8229" strokeWidth="0.6" strokeOpacity="0.2" strokeDasharray="4 4" />
        {[
          { cx: 280, cy: 40, r: 3.5 },
          { cx: 340, cy: 70, r: 3 },
          { cx: 220, cy: 90, r: 4 },
          { cx: 310, cy: 140, r: 3.5 },
          { cx: 270, cy: 160, r: 4.5 },
          { cx: 360, cy: 190, r: 3 },
          { cx: 160, cy: 130, r: 3 },
          { cx: 190, cy: 200, r: 3.5 },
        ].map((n, i) => (
          <g key={i}>
            <circle cx={n.cx} cy={n.cy} r={n.r + 2} fill="#ef8229" fillOpacity="0.2" />
            <circle cx={n.cx} cy={n.cy} r={n.r} fill="#f3472e" fillOpacity="0.9" />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "shield") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="shieldGlow" cx="70%" cy="40%" r="75%">
            <stop offset="0%" stopColor="#f3472e" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#224fa3" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#shieldGlow)" />
        <g stroke="#224fa3" strokeWidth="0.9" strokeOpacity="0.35">
          <polygon points="260,30 290,48 290,82 260,100 230,82 230,48" />
          <polygon points="320,65 350,83 350,117 320,135 290,117 290,83" />
          <polygon points="260,100 290,118 290,152 260,170 230,152 230,118" />
          <polygon points="200,65 230,83 230,117 200,135 170,117 170,83" />
          <polygon points="320,135 350,153 350,187 320,205 290,187 290,153" />
        </g>
        <path
          d="M 50 160 L 130 160 L 150 130 L 170 190 L 190 145 L 210 170 L 230 160 L 380 160"
          stroke="#ef8229"
          strokeWidth="1.6"
          strokeOpacity="0.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="210" cy="170" r="3.5" fill="var(--foreground)" />
      </svg>
    );
  }

  if (type === "geometry") {
    return (
      <svg
        className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="prismGlow" cx="65%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#ef8229" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#224fa3" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#prismGlow)" />
        <g stroke="#ef8229" strokeWidth="0.9" strokeOpacity="0.45">
          <polygon points="280,30 360,75 360,170 280,215 200,170 200,75" />
          <line x1="280" y1="30" x2="280" y2="125" />
          <line x1="360" y1="75" x2="280" y2="125" />
          <line x1="360" y1="170" x2="280" y2="125" />
          <line x1="280" y1="215" x2="280" y2="125" />
          <line x1="200" y1="170" x2="280" y2="125" />
          <line x1="200" y1="75" x2="280" y2="125" />
          <circle cx="280" cy="125" r="45" stroke="#224fa3" strokeWidth="0.8" strokeOpacity="0.4" strokeDasharray="2 3" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
      viewBox="0 0 400 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="apertureGlow" cx="70%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#f3472e" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#224fa3" stopOpacity="0.14" />
          <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="340" fill="url(#apertureGlow)" />
      <g stroke="#ef8229" strokeWidth="0.8" strokeOpacity="0.4">
        <circle cx="280" cy="95" r="25" />
        <circle cx="280" cy="95" r="50" strokeDasharray="3 3" stroke="#224fa3" strokeOpacity="0.45" />
        <circle cx="280" cy="95" r="75" strokeOpacity="0.22" />
        <circle cx="280" cy="95" r="105" strokeDasharray="4 4" strokeOpacity="0.18" />
      </g>
      <g stroke="#f3472e" strokeWidth="1" strokeOpacity="0.65">
        <line x1="270" y1="95" x2="290" y2="95" />
        <line x1="280" y1="85" x2="280" y2="105" />
      </g>
    </svg>
  );
}

function ServiceCardIcon({ letter }: { letter: ServiceItem["letter"] }) {
  switch (letter) {
    case "A":
      // Web Design: Responsive desktop & mobile screen layout
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4.5" width="17.5" height="13.5" rx="2.2" />
          <path d="M3 8.5h17.5" />
          <path d="M6.5 12h6" strokeOpacity="0.5" />
          <path d="M6.5 14.8h4" strokeOpacity="0.4" />
          <path d="M8.5 18v3.5M6 21.5h5.5" />
          <rect
            x="16.5"
            y="10.5"
            width="8.5"
            height="13.5"
            rx="1.8"
            fill="var(--surface)"
            stroke="var(--accent)"
          />
          <path d="M19.75 21.25h2" stroke="var(--accent)" />
        </svg>
      );

    case "B":
      // Digital Marketing: Megaphone & campaign analytics signal
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12.5v3a2 2 0 0 0 2 2h2.2l6.8 3.8V6.7L9.2 10.5H7a2 2 0 0 0-2 2Z" />
          <path d="M8.2 17.5 9.6 22a1.4 1.4 0 0 0 1.35 1h1.1a1.2 1.2 0 0 0 1.15-1.55L12.3 18.7" />
          <path d="M19 10.2a4.6 4.6 0 0 1 0 7.6" stroke="var(--accent)" />
          <path d="M22 7.5a8.2 8.2 0 0 1 0 13" stroke="var(--accent)" strokeOpacity="0.7" />
          <circle cx="19.5" cy="14" r="1.1" fill="var(--accent)" stroke="none" />
        </svg>
      );

    case "C":
      // Website Development: Laptop & code brackets
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="5.5" width="20" height="13.5" rx="2" />
          <path d="M2.5 22h23" />
          <path d="M10.5 19h7" strokeOpacity="0.5" />
          <path d="m10.5 10.2-2.5 2 2.5 2" stroke="var(--accent)" />
          <path d="m17.5 10.2 2.5 2-2.5 2" stroke="var(--accent)" />
          <path d="m15 9.4-2 5.6" stroke="var(--accent)" />
        </svg>
      );

    case "D":
      // Branding & Visual Identity: Creative palette & vector identity mark
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 4C8.48 4 4 8.25 4 13.5c0 4.6 3.35 8.15 7.45 8.48 1.28.1 2.05-.72 2.05-1.68 0-.65-.22-1.15-.22-1.72 0-.96.76-1.68 1.72-1.68h2.05c3.52 0 6.95-2.65 6.95-6.2C24 6.72 19.52 4 14 4Z" />
          <circle cx="9.2" cy="11.5" r="1.2" fill="currentColor" stroke="none" opacity="0.7" />
          <circle cx="13.2" cy="8.5" r="1.2" fill="var(--accent)" stroke="none" />
          <circle cx="17.8" cy="9.6" r="1.2" fill="currentColor" stroke="none" opacity="0.7" />
          <circle cx="18.8" cy="13.6" r="1.4" stroke="var(--accent)" />
        </svg>
      );

    case "E":
      // Search Engine Optimization (SEO): Search & ranking analytics
      return (
        <svg
          viewBox="0 0 28 28"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="7.2" />
          <path d="m17.4 17.4 5.8 5.8" />
          <path d="M8.5 14.5v-2.2" stroke="var(--accent)" />
          <path d="M12 14.5v-4.2" stroke="var(--accent)" />
          <path d="M15.5 14.5V8.8" stroke="var(--accent)" />
          <path d="m8.2 10.5 3.6-2.5 3.7.8" stroke="var(--accent)" strokeOpacity="0.65" />
        </svg>
      );
  }
}

export function Services() {
  return (
    <Section
      id="services"
      showBackground={true}
      backgroundIntensity={0.7}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="lg"
    >
      <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
        <div className="ny7-tag justify-center">
          <span>OUR CORE SERVICES</span>
        </div>
        <h2 className="ny7-h2">
          Creative and Digital Solutions That Help Brands Grow
        </h2>
        <p className="ny7-body">
          From custom website design and strategic branding to SEO and digital marketing, we bring the right expertise together to strengthen your online presence, reach the right audience and support meaningful business growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {services.map((service) => (
          <Link
            key={service.letter}
            href={service.href}
            className="group min-h-[300px] sm:min-h-[340px] flex flex-col justify-between rounded-2xl p-7 sm:p-8 relative overflow-hidden bg-surface border border-border transition-all duration-500 hover:border-accent/50 hover:shadow-[0_0_35px_rgba(243,71,46,0.22)] dark:hover:shadow-[0_0_35px_rgba(239,130,41,0.18)] hover:-translate-y-1 block shadow-sm dark:shadow-none"
          >
            <CardBackgroundGraphic type={service.svgType} />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, var(--card-overlay-mid), var(--card-overlay-end))",
              }}
            />
            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className="text-4xl sm:text-5xl font-light text-foreground/90 tracking-normal font-sans">
                {service.letter}
              </span>
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl border border-border-subtle/80 bg-surface-muted/60 text-foreground/85 transition-all duration-500 group-hover:border-accent/45 group-hover:bg-accent/10 group-hover:scale-105">
                <ServiceCardIcon letter={service.letter} />
              </div>
            </div>
            <div className="relative z-10 pt-16 sm:pt-20">
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-accent mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-foreground-body leading-relaxed font-normal">
                {service.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}