"use client";

import Link from "next/link";

interface ServiceItem {
  letter: string;
  title: string;
  description: string;
  href: string;
  svgType: "fiber" | "network" | "shield" | "geometry" | "circuit" | "aperture";
}

const services: ServiceItem[] = [
  {
    letter: "A",
    title: "WEB DESIGN",
    description: "We create sleek, responsive websites that reflect your brand and drive results.",
    href: "/services#web-design",
    svgType: "fiber",
  },
  {
    letter: "B",
    title: "DIGITAL MARKETING",
    description: "We help you attract and convert customers through targeted online strategies.",
    href: "/services#digital-marketing",
    svgType: "network",
  },
  {
    letter: "C",
    title: "WEBSITE MAINTENANCE",
    description: "We keep your site running smoothly with regular updates, fixes, and backups.",
    href: "/services#maintenance",
    svgType: "shield",
  },
  {
    letter: "D",
    title: "BRANDING & VISUAL IDENTITY",
    description: "We design logos and visuals that make your brand memorable and consistent.",
    href: "/services#branding",
    svgType: "geometry",
  },
  {
    letter: "E",
    title: "SEARCH ENGINE OPTIMIZATION (SEO)",
    description: "We optimize your website to rank higher and get found on search engines.",
    href: "/services#seo",
    svgType: "circuit",
  },
  {
    letter: "F",
    title: "PROFESSIONAL PHOTOGRAPHY",
    description: "High-impact corporate, commercial, and portrait imagery powered by Vionsys Creative Studio.",
    href: "/services#photography",
    svgType: "aperture",
  },
];

function CardBackgroundGraphic({ type }: { type: ServiceItem["svgType"] }) {
  if (type === "fiber") {
    // Card A: Fiber-optic strands / glowing vertical particle threads raining down (as in screenshot 2)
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
            <stop offset="0%" stopColor="#00fffc" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#0d4f4d" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <filter id="cyanBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="400" height="340" fill="url(#fiberGlow)" />
        {/* Fiber lines */}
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
              stroke="#00fffc"
              strokeWidth="0.85"
              strokeOpacity={item.op * 0.45}
            />
            <circle
              cx={item.x2}
              cy={item.y2}
              r={item.r}
              fill="#00fffc"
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
        {/* Additional dispersed glowing dust particles */}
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
          <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#00fffc" fillOpacity={p.o} filter="url(#cyanBlur)" />
        ))}
      </svg>
    );
  }

  if (type === "circuit") {
    // Card E: Cybernetic PCB circuit board traces (as in screenshot 2)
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
            <stop offset="0%" stopColor="#00fffc" stopOpacity="0.2" />
            <stop offset="60%" stopColor="#083a45" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <filter id="circuitGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="400" height="340" fill="url(#circuitGrad)" />
        {/* Horizontal & Diagonal bus lines */}
        <g stroke="#00fffc" strokeWidth="1.2" strokeOpacity="0.45" fill="none">
          {/* Main bus track 1 */}
          <path d="M 0 50 L 140 50 L 180 90 L 320 90 L 350 60 L 400 60" />
          {/* Main bus track 2 */}
          <path d="M 0 80 L 120 80 L 160 120 L 260 120 L 290 90 L 400 90" />
          {/* Main bus track 3 */}
          <path d="M 0 110 L 90 110 L 140 160 L 220 160 L 250 130 L 400 130" />
          {/* Branch tracks */}
          <path d="M 180 90 L 180 170 L 210 200 L 400 200" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 320 90 L 320 170 L 360 210 L 400 210" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 60 50 L 60 0" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 240 50 L 240 0" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 370 60 L 370 0" strokeWidth="0.8" strokeOpacity="0.3" />
          <path d="M 120 80 L 120 0" strokeWidth="0.8" strokeOpacity="0.3" />
        </g>
        {/* Node pads / vias */}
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
            <circle cx={via.cx} cy={via.cy} r="4" fill="#000000" stroke="#00fffc" strokeWidth="1.2" />
            <circle cx={via.cx} cy={via.cy} r="2" fill="#00fffc" filter="url(#circuitGlow)" />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "network") {
    // Card B: Digital Marketing - Data Matrix & Growth Pulses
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
            <stop offset="0%" stopColor="#00fffc" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#116dff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#netGlow)" />
        {/* Network connections */}
        <g stroke="#00fffc" strokeWidth="0.8" strokeOpacity="0.35">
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
        {/* Concentric waves */}
        <circle cx="280" cy="110" r="45" stroke="#00fffc" strokeWidth="0.6" strokeOpacity="0.2" strokeDasharray="3 3" />
        <circle cx="280" cy="110" r="85" stroke="#00fffc" strokeWidth="0.6" strokeOpacity="0.15" strokeDasharray="4 4" />
        {/* Nodes */}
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
            <circle cx={n.cx} cy={n.cy} r={n.r + 2} fill="#00fffc" fillOpacity="0.2" />
            <circle cx={n.cx} cy={n.cy} r={n.r} fill="#00fffc" fillOpacity="0.9" />
          </g>
        ))}
      </svg>
    );
  }

  if (type === "shield") {
    // Card C: Website Maintenance - Hexagonal Mesh & Real-time Pulse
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
            <stop offset="0%" stopColor="#00fffc" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#0d3c40" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#shieldGlow)" />
        {/* Hexagonal cyber grid */}
        <g stroke="#00fffc" strokeWidth="0.7" strokeOpacity="0.25">
          <polygon points="260,30 290,48 290,82 260,100 230,82 230,48" />
          <polygon points="320,65 350,83 350,117 320,135 290,117 290,83" />
          <polygon points="260,100 290,118 290,152 260,170 230,152 230,118" />
          <polygon points="200,65 230,83 230,117 200,135 170,117 170,83" />
          <polygon points="320,135 350,153 350,187 320,205 290,187 290,153" />
        </g>
        {/* Heartbeat pulse wave */}
        <path
          d="M 50 160 L 130 160 L 150 130 L 170 190 L 190 145 L 210 170 L 230 160 L 380 160"
          stroke="#00fffc"
          strokeWidth="1.6"
          strokeOpacity="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="210" cy="170" r="3.5" fill="#ffffff" />
      </svg>
    );
  }

  if (type === "geometry") {
    // Card D: Branding - Neon Polygon Prism & Radiant Vector Lines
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
            <stop offset="0%" stopColor="#00fffc" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#116dff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="340" fill="url(#prismGlow)" />
        {/* Isometric Prism Mesh */}
        <g stroke="#00fffc" strokeWidth="0.9" strokeOpacity="0.4">
          <polygon points="280,30 360,75 360,170 280,215 200,170 200,75" />
          <line x1="280" y1="30" x2="280" y2="125" />
          <line x1="360" y1="75" x2="280" y2="125" />
          <line x1="360" y1="170" x2="280" y2="125" />
          <line x1="280" y1="215" x2="280" y2="125" />
          <line x1="200" y1="170" x2="280" y2="125" />
          <line x1="200" y1="75" x2="280" y2="125" />
          {/* Inner accent ring */}
          <circle cx="280" cy="125" r="45" stroke="#00fffc" strokeWidth="0.6" strokeOpacity="0.3" strokeDasharray="2 3" />
        </g>
      </svg>
    );
  }

  // Card F: Professional Photography - Luminous Optical Rays & Lens Sensor Grid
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
          <stop offset="0%" stopColor="#00fffc" stopOpacity="0.25" />
          <stop offset="60%" stopColor="#0d3f45" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="340" fill="url(#apertureGlow)" />
      {/* Concentric aperture circles */}
      <g stroke="#00fffc" strokeWidth="0.8" strokeOpacity="0.35">
        <circle cx="280" cy="95" r="25" />
        <circle cx="280" cy="95" r="50" strokeDasharray="3 3" />
        <circle cx="280" cy="95" r="75" strokeOpacity="0.2" />
        <circle cx="280" cy="95" r="105" strokeDasharray="4 4" strokeOpacity="0.15" />
      </g>
      {/* Sensor grid markers */}
      <g stroke="#00fffc" strokeWidth="1" strokeOpacity="0.6">
        <line x1="270" y1="95" x2="290" y2="95" />
        <line x1="280" y1="85" x2="280" y2="105" />
      </g>
    </svg>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-black relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="glow-orb-cyan top-1/4 -right-32 w-[550px] h-[550px]" />
      <div className="glow-orb-blue bottom-1/4 -left-32 w-[550px] h-[550px]" />

      <div className="container-ny7 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="ny7-tag justify-center">
            <span>OUR CORE SERVICES</span>
          </div>
          <h2 className="ny7-h2">
            Creative &amp; Technical Services Built for Real Growth
          </h2>
          <p className="ny7-body">
            From bespoke web design to full-funnel digital marketing, we engineer digital experiences that convert visitors into loyal clients.
          </p>
        </div>

        {/* 6 Services Grid: 3 columns on desktop, matching Screenshot 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {services.map((service) => (
            <Link
              key={service.letter}
              href={service.href}
              className="group min-h-[300px] sm:min-h-[340px] flex flex-col justify-between rounded-2xl p-7 sm:p-8 relative overflow-hidden bg-[#121215] border border-[#24242b] transition-all duration-500 hover:border-[#00fffc]/50 hover:shadow-[0_0_35px_rgba(0,255,252,0.16)] hover:-translate-y-1 block"
            >
              {/* Animated Tech Background Graphic on Hover */}
              <CardBackgroundGraphic type={service.svgType} />

              {/* Dark Gradient Overlay so text always stays razor-sharp */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#121215]/50 to-[#121215]/95 pointer-events-none" />

              {/* Card Top: Large Letter (A, B, C, D, E, F) */}
              <div className="relative z-10">
                <span className="text-4xl sm:text-5xl font-light text-white/90 tracking-normal font-sans">
                  {service.letter}
                </span>
              </div>

              {/* Card Bottom: Cyan Title and Description */}
              <div className="relative z-10 pt-16 sm:pt-20">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#00fffc] mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[#d6dcdc] leading-relaxed font-normal">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
