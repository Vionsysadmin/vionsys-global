"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { RevealBlock } from "@/components/ui/RevealBlock";
import {
  ALL_SERVICES_LIST,
  type ServiceSubpageData,
} from "@/data/services";
import { cn } from "@/lib/utils";

function SeoVisualCard() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full bg-gradient-to-br from-[#070b14] via-[#0d1629] to-[#1a0d08]"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 600 560"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="seoSubpageGlow" cx="65%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ef8229" stopOpacity="0.38" />
            <stop offset="50%" stopColor="#224fa3" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#050811" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="560" fill="url(#seoSubpageGlow)" />
        <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1">
          {[80, 160, 240, 320, 400, 480].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="560" />
          ))}
          {[80, 160, 240, 320, 400, 480].map((y) => (
            <line key={y} x1="0" y1={y} x2="600" y2={y} />
          ))}
        </g>
        <g fill="#224fa3" fillOpacity="0.35" stroke="#60a5fa" strokeOpacity="0.45">
          <rect x="95" y="310" width="44" height="125" rx="8" />
          <rect x="165" y="265" width="44" height="170" rx="8" />
          <rect x="235" y="220" width="44" height="215" rx="8" />
          <rect x="305" y="170" width="44" height="265" rx="8" />
          <rect
            x="375"
            y="120"
            width="44"
            height="315"
            rx="8"
            fill="#f3472e"
            fillOpacity="0.38"
            stroke="#ef8229"
            strokeOpacity="0.75"
          />
        </g>
        <path
          d="M 85 330 C 170 305, 245 225, 425 105"
          stroke="#ef8229"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle
          cx="425"
          cy="105"
          r="9"
          fill="#f3472e"
          stroke="#ffffff"
          strokeWidth="2.5"
        />
        <circle
          cx="465"
          cy="160"
          r="48"
          stroke="#ffffff"
          strokeOpacity="0.24"
          strokeWidth="2"
        />
        <line
          x1="500"
          y1="195"
          x2="538"
          y2="233"
          stroke="#ffffff"
          strokeOpacity="0.3"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function ServiceDetailPage({
  service,
}: {
  service: ServiceSubpageData;
}) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const otherServices = ALL_SERVICES_LIST.filter(
    (item) => item.slug !== service.slug
  );

  return (
    <>
      {/* 1. Service Hero */}
      <Section
        id="service-hero"
        showBackground={true}
        backgroundIntensity={0.65}
        showGrid={true}
        showOrbs={true}
        showParticles={false}
        padding="none"
        className="pt-28 pb-16 sm:pt-36 sm:pb-24"
      >
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="animate-fade-up flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-8"
          >
            <Link href="/services" className="hover:text-accent transition-colors">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-accent">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="animate-fade-up delay-1 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-[0.18em]">
                <span className="h-2 w-2 rounded-full bg-[#f3472e]" aria-hidden="true" />
                <span>
                  Service {service.letter} &bull; {service.category}
                </span>
              </div>

              <h1 className="animate-fade-up delay-2 ny7-h1 !text-4xl sm:!text-5xl lg:!text-[56px] leading-[1.06]">
                {service.headlinePrefix}{" "}
                <span className="text-gradient">{service.headlineAccent}</span>
              </h1>

              <p className="animate-fade-up delay-3 text-base sm:text-lg text-foreground-body leading-relaxed max-w-2xl">
                {service.heroDescription}
              </p>

              <div className="animate-fade-up delay-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Link href="#service-enquiry" className="group btn-ny7-primary">
                  <span>Start a {service.title} Project</span>
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.3}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>

                <Link href="/services" className="btn-ny7-secondary">
                  <span>All Services</span>
                </Link>
              </div>

              {/* Outcome Strip */}
              <div className="animate-fade-up delay-5 grid grid-cols-3 gap-4 pt-6 border-t border-border-faint max-w-xl">
                {service.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <div className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5 animate-fade-up delay-3">
              <div className="group relative aspect-[4/4.2] w-full rounded-3xl overflow-hidden border border-border bg-surface shadow-2xl transition-all duration-500 hover:border-accent/40 hover:shadow-[0_24px_60px_rgba(243,71,46,0.16)]">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={`${service.title} by Vionsys Global`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <SeoVisualCard />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                />

                <div className="absolute inset-x-6 bottom-6 z-10 flex items-center justify-between gap-4">
                  <div>
                    {/* <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ef8229]">
                      Vionsys Studio
                    </div> */}
                    <div className="font-display font-bold text-xl text-white">
                      {service.title}
                    </div>
                  </div>

                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229] text-white font-display font-bold text-lg shadow-lg">
                    {service.letter}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Capabilities Grid */}
      <Section
        id="service-capabilities"
        showBackground={false}
        padding="lg"
      >
        <div className="max-w-7xl mx-auto">
          <RevealBlock className="max-w-3xl mb-12 lg:mb-14 space-y-3">
            <div className="ny7-tag">
              <span>WHAT WE DELIVER</span>
            </div>
            <h2 className="ny7-h2">{service.capabilitiesTitle}</h2>
            <p className="ny7-body text-sm sm:text-base">
              {service.capabilitiesSubtitle}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.capabilities.map((cap, idx) => (
              <RevealBlock key={cap.title} delayMs={idx * 75} className="h-full">
                <article className="group h-full rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_14px_38px_rgba(243,71,46,0.16)] dark:hover:shadow-[0_14px_38px_rgba(239,130,41,0.14)]">
                  <div className="flex items-center justify-between mb-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 border border-accent/25 text-accent font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-110">
                      0{idx + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-border group-hover:bg-[#f3472e] transition-colors"
                    />
                  </div>

                  <h3 className="font-display font-bold text-xl text-foreground mb-2.5 group-hover:text-accent transition-colors">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-foreground-body leading-relaxed">
                    {cap.description}
                  </p>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Process Steps */}
      <Section
        id="service-process"
        showBackground={true}
        backgroundIntensity={0.45}
        showGrid={true}
        showOrbs={false}
        padding="lg"
      >
        <div className="max-w-7xl mx-auto">
          <RevealBlock className="text-center max-w-2xl mx-auto mb-12 lg:mb-14 space-y-3">
            <div className="ny7-tag justify-center">
              <span>OUR WORKFLOW</span>
            </div>
            <h2 className="ny7-h2">How We Execute</h2>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map((step, idx) => (
              <RevealBlock key={step.step} delayMs={idx * 90} className="h-full">
                <div className="group relative h-full rounded-2xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-[0_12px_32px_rgba(243,71,46,0.15)] dark:hover:shadow-[0_12px_32px_rgba(243,71,46,0.12)]">
                  <div>
                    <span className="inline-block font-display font-extrabold text-3xl text-gradient transition-transform duration-300 group-hover:scale-105">
                      {step.step}
                    </span>
                    <h3 className="mt-3 font-display font-bold text-lg text-foreground group-hover:text-accent transition-colors">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Stack + FAQs + Sibling Services */}
      <Section
        id="service-faq"
        showBackground={false}
        padding="lg"
      >
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Tech / Deliverables Stack */}
            <RevealBlock className="lg:col-span-5" delayMs={40}>
              <div className="rounded-3xl border border-border bg-surface p-7 sm:p-8 space-y-5 transition-all duration-300 hover:border-accent/35">
                <div className="ny7-tag">
                  <span>CAPABILITIES STACK</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-foreground">
                  {service.stackLabel}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Every {service.title.toLowerCase()} engagement is tailored around
                  your timeline, growth stage, and commercial objectives.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {service.stackItems.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-surface-muted px-3.5 py-1.5 text-xs font-medium text-foreground-body transition-colors hover:border-accent/45 hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </RevealBlock>

            {/* Interactive FAQ */}
            <RevealBlock className="lg:col-span-7 space-y-4" delayMs={120}>
              <div className="ny7-tag">
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>

              <div className="space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className={cn(
                        "rounded-2xl border bg-surface transition-all duration-300",
                        isOpen
                          ? "border-accent/50 shadow-md"
                          : "border-border hover:border-accent/30"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                      >
                        <span className="font-display font-semibold text-base sm:text-lg text-foreground">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-all duration-300",
                            isOpen
                              ? "bg-accent border-accent text-accent-contrast rotate-180"
                              : "border-border text-muted"
                          )}
                        >
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-5 text-sm text-foreground-body leading-relaxed border-t border-border-faint pt-4">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>

          {/* Explore Other Services */}
          <RevealBlock className="pt-8 border-t border-border-faint" delayMs={60}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <h3 className="font-display font-bold text-2xl text-foreground">
                Explore Other Services
              </h3>
              <Link
                href="/services"
                className="text-xs font-bold uppercase tracking-[0.18em] text-accent hover:underline"
              >
                View All Services &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherServices.map((item, idx) => (
                <RevealBlock
                  key={item.slug}
                  delayMs={idx * 75}
                  className="h-full"
                >
                  <Link
                    href={`/services/${item.slug}`}
                    className="group block h-full rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-[0_12px_32px_rgba(243,71,46,0.14)] dark:hover:shadow-[0_12px_32px_rgba(239,130,41,0.14)]"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-widest text-accent">
                        {item.letter}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-muted group-hover:text-accent group-hover:translate-x-1 transition-all"
                      >
                        &rarr;
                      </span>
                    </div>
                    <div className="font-display font-bold text-base text-foreground group-hover:text-accent transition-colors">
                      {item.title}
                    </div>
                    <div className="text-xs text-muted mt-1 line-clamp-2">
                      {item.category}
                    </div>
                  </Link>
                </RevealBlock>
              ))}
            </div>
          </RevealBlock>
        </div>
      </Section>
    </>
  );
}
