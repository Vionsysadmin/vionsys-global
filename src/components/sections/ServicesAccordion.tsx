"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

interface ServiceDetail {
  id: string;
  letter: string;
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  deliverables: string[];
  image?: string;
  fallbackVariant?: "seo" | "photography";
}

const SERVICES_LIST: ServiceDetail[] = [
  {
    id: "web-design",
    letter: "A",
    title: "Web Design",
    shortTitle: "Web Design",
    href: "/services/web-design",
    description:
      "We design sleek, responsive websites that reflect your brand identity, offer a seamless user experience and make it easier for visitors to connect with your business.",
    deliverables: [
      "Bespoke UI/UX Architecture",
      "Responsive Next.js & Modern Web",
      "Conversion-Centered Landing Systems",
    ],
    image: "/images/services/webdesign.png",
  },
  {
    id: "digital-marketing",
    letter: "B",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    href: "/services/digital-marketing",
    description:
      "We help you attract, engage, and convert high-intent B2B buyers through data-backed campaigns and full-funnel online strategies.",
    deliverables: [
      "Full-Funnel Paid & Organic Growth",
      "Multi-Channel Campaign Strategy",
      "Pipeline & ROI Attribution",
    ],
    image: "/images/services/digital- marketing.png",
  },
  {
    id: "website-development",
    letter: "C",
    title: "Website Development",
    shortTitle: "Website Development",
    href: "/services/website-development",
    description:
      "High-performance, scalable websites built with clean Next.js architecture, strong security and ongoing maintenance to support your business as it grows.",
    deliverables: [
      "Next.js & Full-Stack Engineering",
      "Core Web Vitals Speed Tuning",
      "24/7 Monitoring & Backups",
    ],
    image: "/images/services/website development.png",
  },
  {
    id: "branding",
    letter: "D",
    title: "Branding & Visual Identity",
    shortTitle: "Branding & Identity",
    href: "/services/branding",
    description:
      "Distinctive logos, well-defined typography and cohesive brand guidelines that bring your brand together and make it instantly recognisable across platforms.",
    deliverables: [
      "Brand Positioning & Messaging",
      "Logo Systems & Color Architecture",
      "Comprehensive Design Guidelines",
    ],
    image: "/images/services/branding.jpg",
  },
  {
    id: "seo",
    letter: "E",
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO Optimization",
    href: "/services/seo",
    description:
      "We engineer technical SEO, content architecture, and AI-era search visibility so your brand ranks higher and earns organic demand.",
    deliverables: [
      "Technical SEO & Schema Audits",
      "High-Intent Content Strategy",
      "AI & Organic Search Visibility",

    ],
    fallbackVariant: "seo",
  },
  // {
  //   id: "photography",
  //   letter: "F",
  //   title: "Professional Photography",
  //   shortTitle: "Photography",
  //   href: "/contact",
  //   description:
  //     "High-impact corporate, commercial, and executive portrait imagery produced to elevate your digital presence and storytelling.",
  //   deliverables: [
  //     "Executive & Team Portraiture",
  //     "Commercial & Product Visuals",
  //     "Brand Editorial Art Direction",
  //   ],
  //   fallbackVariant: "photography",
  // },
];

function ServiceBackdropArt({
  variant,
  isActive,
}: {
  variant: "seo" | "photography";
  isActive: boolean;
}) {
  if (variant === "seo") {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#070b14] via-[#0d1629] to-[#1a0d08]"
      >
        <svg
          className={cn(
            "h-full w-full transition-transform duration-700",
            isActive ? "scale-105" : "scale-100"
          )}
          viewBox="0 0 600 520"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="seoGlow" cx="65%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ef8229" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#224fa3" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#050811" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="520" fill="url(#seoGlow)" />
          <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1">
            {[80, 160, 240, 320, 400, 480].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="520" />
            ))}
            {[80, 160, 240, 320, 400].map((y) => (
              <line key={y} x1="0" y1={y} x2="600" y2={y} />
            ))}
          </g>
          {/* Rising search trajectory bars & trend line */}
          <g fill="#224fa3" fillOpacity="0.35" stroke="#60a5fa" strokeOpacity="0.4">
            <rect x="95" y="290" width="44" height="120" rx="8" />
            <rect x="165" y="245" width="44" height="165" rx="8" />
            <rect x="235" y="200" width="44" height="210" rx="8" />
            <rect x="305" y="155" width="44" height="255" rx="8" />
            <rect x="375" y="105" width="44" height="305" rx="8" fill="#f3472e" fillOpacity="0.35" stroke="#ef8229" strokeOpacity="0.7" />
          </g>
          <path
            d="M 85 310 C 170 290, 245 210, 425 90"
            stroke="#ef8229"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="425" cy="90" r="9" fill="#f3472e" stroke="#ffffff" strokeWidth="2.5" />
          <circle cx="465" cy="145" r="48" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="2" />
          <line x1="500" y1="180" x2="538" y2="218" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-gradient-to-br from-[#09080c] via-[#170d12] to-[#0a1220]"
    >
      <svg
        className={cn(
          "h-full w-full transition-transform duration-700",
          isActive ? "scale-105" : "scale-100"
        )}
        viewBox="0 0 600 520"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="photoLensGlow" cx="55%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#f3472e" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#ef8229" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#09080c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="520" fill="url(#photoLensGlow)" />
        {/* Optical aperture rings & viewfinder frame */}
        <circle cx="320" cy="215" r="145" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1.5" />
        <circle cx="320" cy="215" r="112" stroke="#ef8229" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 6" />
        <circle cx="320" cy="215" r="78" stroke="#f3472e" strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="320" cy="215" r="36" fill="#ef8229" fillOpacity="0.16" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" />
        <g stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round">
          <path d="M90 95 V65 H120" />
          <path d="M510 95 V65 H480" />
          <path d="M90 345 V375 H120" />
          <path d="M510 345 V375 H480" />
          <line x1="305" y1="215" x2="335" y2="215" />
          <line x1="320" y1="200" x2="320" y2="230" />
        </g>
      </svg>
    </div>
  );
}

export function ServicesAccordion() {
  const [activeId, setActiveId] = useState<string>(SERVICES_LIST[0].id);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && SERVICES_LIST.some((s) => s.id === hash)) {
        setActiveId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const activeService =
    SERVICES_LIST.find((s) => s.id === activeId) ?? SERVICES_LIST[0];

  return (
    <Section
      id="services"
      showBackground={true}
      backgroundIntensity={0.65}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="none"
      className="pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Hidden anchor targets for Header service hash links */}
      <div className="sr-only" aria-hidden="true">
        {SERVICES_LIST.map((service) => (
          <span key={service.id} id={service.id} />
        ))}
      </div>

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-4">
        <div className="ny7-tag justify-center">
          <span>OUR CORE SERVICES</span>
        </div>
        <h1 className="ny7-h1 !text-3xl sm:!text-4xl lg:!text-5xl">
          Creative &amp; Technical Services Built for{" "}
          <span className="text-gradient">Real Growth</span>
        </h1>
        <p className="ny7-body text-sm sm:text-base max-w-2xl mx-auto">
          Hover or select any service pillar below to explore how we design,
          engineer, market, and maintain high-performing digital brands.
        </p>
      </div>

      {/* Desktop Expanding Horizontal Accordion Gallery */}
      <div
        className="hidden lg:flex items-stretch gap-3.5 h-[480px] xl:h-[530px] max-w-7xl mx-auto"
        role="region"
        aria-label="Interactive services showcase"
      >
        {SERVICES_LIST.map((service) => {
          const isActive = service.id === activeId;

          return (
            <div
              key={service.id}
              onMouseEnter={() => setActiveId(service.id)}
              onClick={() => setActiveId(service.id)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border transition-[flex-grow,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer",
                isActive
                  ? "flex-[3.6] border-[#f3472e]/65 shadow-[0_20px_55px_rgba(243,71,46,0.22)]"
                  : "flex-[0.72] border-slate-200/80 dark:border-white/15 hover:border-[#ef8229]/60"
              )}
            >
              {/* Invisible accessible button for keyboard selection */}
              <button
                type="button"
                onFocus={() => setActiveId(service.id)}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveId(service.id);
                }}
                aria-expanded={isActive}
                aria-label={`${service.title}: ${service.description}`}
                className="absolute inset-0 z-10 w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-accent"
              />

              {/* Background Visual */}
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1280px) 45vw, 560px"
                  className={cn(
                    "object-cover object-center transition-all duration-700 ease-out motion-reduce:transition-none",
                    isActive
                      ? "scale-[1.03] brightness-95"
                      : "scale-100 brightness-75 group-hover:brightness-90"
                  )}
                />
              ) : (
                <ServiceBackdropArt
                  variant={service.fallbackVariant ?? "seo"}
                  isActive={isActive}
                />
              )}

              {/* Readability Scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                style={{
                  background: isActive
                    ? "linear-gradient(to top, rgba(0, 0, 0, 0.96) 0%, rgba(0, 0, 0, 0.78) 28%, rgba(0, 0, 0, 0.35) 58%, rgba(0, 0, 0, 0.04) 85%, transparent 100%)"
                    : "linear-gradient(to top, rgba(0, 0, 0, 0.94) 0%, rgba(0, 0, 0, 0.68) 28%, rgba(0, 0, 0, 0.28) 58%, rgba(0, 0, 0, 0.04) 85%, transparent 100%)",
                }}
              />

              {/* Top Letter Indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-5 left-5 z-10 flex items-center gap-2"
              >
                <span
                  className={cn(
                    "inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border transition-colors duration-300",
                    isActive
                      ? "bg-[#f3472e] border-[#f3472e] text-white"
                      : "bg-black/45 border-white/25 text-white/85 backdrop-blur-sm"
                  )}
                >
                  {service.letter}
                </span>
              </div>

              {/* Collapsed Vertical Rotated Label */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-7 z-10 flex justify-center transition-all duration-300",
                  isActive
                    ? "opacity-0 translate-y-2"
                    : "opacity-100 translate-y-0"
                )}
              >
                <span className="[writing-mode:vertical-rl] rotate-180 font-display font-semibold text-base xl:text-lg tracking-wide text-white whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  {service.shortTitle}
                </span>
              </div>

              {/* Expanded Horizontal Content Panel */}
              <div
                className={cn(
                  "pointer-events-none absolute inset-x-0 bottom-0 z-20 p-7 xl:p-8 transition-all duration-500",
                  isActive
                    ? "opacity-100 translate-y-0 delay-100"
                    : "opacity-0 translate-y-4"
                )}
              >
                <div className="max-w-lg space-y-3">
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ef8229]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#f3472e]" />
                    Service {service.letter}
                  </span>

                  <h2 className="font-display font-bold text-2xl xl:text-3xl text-white tracking-tight">
                    {service.title}
                  </h2>

                  <p className="text-sm text-zinc-200 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-white/10 border border-white/15 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-zinc-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 pointer-events-auto flex flex-wrap items-center gap-3">
                    <Link
                      href={service.href}
                      tabIndex={isActive ? 0 : -1}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:brightness-110 transition-all"
                    >
                      <span>{service.href === "/contact" ? "Start a Project" : "Explore Service"}</span>
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Tablet & Mobile Interactive Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4 sm:gap-5 max-w-5xl mx-auto">
        {SERVICES_LIST.map((service) => {
          const isActive = service.id === activeId;

          return (
            <div
              key={service.id}
              onClick={() => setActiveId(service.id)}
              className={cn(
                "group relative min-h-[300px] sm:min-h-[330px] rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col justify-between p-6",
                isActive
                  ? "border-[#f3472e]/70 shadow-[0_14px_35px_rgba(243,71,46,0.2)]"
                  : "border-slate-200/80 dark:border-white/15"
              )}
            >
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center brightness-90"
                />
              ) : (
                <ServiceBackdropArt
                  variant={service.fallbackVariant ?? "seo"}
                  isActive={isActive}
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: "linear-gradient(to top, #000000 0%, rgba(0,0,0,0.7) 60%, transparent 100%)",
                }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#f3472e] text-white text-xs font-bold">
                  {service.letter}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ef8229]">
                  Vionsys Studio
                </span>
              </div>

              <div className="relative z-10 space-y-2.5 pt-16">
                <h2 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {service.title}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  {service.description}
                </p>
                <div className="pt-2">
                  <Link
                    href={service.href}
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#ef8229] hover:text-white transition-colors"
                  >
                    <span>Explore Service</span>
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Service Highlight Strip (Desktop Quick Summary) */}
      <div className="hidden lg:flex items-center justify-between gap-6 max-w-7xl mx-auto mt-6 px-6 py-4 rounded-2xl bg-surface border border-border">
        <div className="flex items-center gap-4 min-w-0">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent shrink-0">
            Selected ({activeService.letter})
          </span>
          <span className="text-sm font-semibold text-foreground truncate">
            {activeService.title}
          </span>
          <span className="text-sm text-muted truncate">
            &mdash; {activeService.deliverables.join(" • ")}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {SERVICES_LIST.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => setActiveId(service.id)}
              aria-label={`Select ${service.title}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                service.id === activeId
                  ? "w-7 bg-[#f3472e]"
                  : "w-2 bg-border-highlight hover:bg-accent/60"
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
