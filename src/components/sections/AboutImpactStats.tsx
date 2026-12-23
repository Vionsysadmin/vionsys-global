"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";

interface StatCard {
  id: string;
  target: number;
  suffix: string;
  description: string;
  icon: ReactNode;
}

const STAT_CARDS: StatCard[] = [
  {
    id: "happy-clients",
    target: 50,
    suffix: " +",
    description: "Happy clients across various industries",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0Zm6 3a2 2 0 11-4 0 2 2 0 014 0ZM7 10a2 2 0 11-4 0 2 2 0 014 0Z"
        />
      </svg>
    ),
  },
  {
    id: "delivered-projects",
    target: 120,
    suffix: " +",
    description: "Successfully delivered high-quality projects",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
        />
      </svg>
    ),
  },
  {
    id: "client-satisfaction",
    target: 98,
    suffix: " %",
    description: "Client satisfaction based on surveys",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M4 20h16M6 16v-3m4 3V10m4 6v-4m4 4V7m0 0-3 1m3-1-1 3"
        />
      </svg>
    ),
  },
  {
    id: "client-retention",
    target: 85,
    suffix: " %",
    description: "of our clients stay with us for the long term",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="M4 5v14h16M7 15l4-4 3 3 5-6m0 0h-4m4 0v4"
        />
      </svg>
    ),
  },
];

export function AboutImpactStats() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<number[]>(() =>
    STAT_CARDS.map((card) => card.target)
  );

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();

          const durationMs = 1350;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setCounts(
              STAT_CARDS.map((card) => Math.round(card.target * eased))
            );

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          setCounts(STAT_CARDS.map(() => 0));
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <Section
      id="approach-impact"
      showBackground={false}
      padding="lg"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top Two-Column Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 lg:mb-14">
          <div className="lg:col-span-6">
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-zinc-400">
              OUR APPROACH
            </span>
            <div
              aria-hidden="true"
              className="mt-2.5 h-[3px] w-10 rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229]"
            />

            <h2
              id="approach-impact-heading"
              className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-[50px] leading-[1.08] tracking-tight text-slate-950 dark:text-white"
            >
              Every brand moment is an opportunity to be{" "}
              <span className="text-[#f3472e] dark:text-[#ef8229]">chosen.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 dark:lg:border-white/15 lg:pl-10 xl:pl-12 pt-1 space-y-4">
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-[1.75]">
              We bring brand strategy, brand identity, content marketing,
              digital marketing and AI search visibility together to create a
              consistent, connected brand experience. Every engagement starts
              with understanding what makes your business distinct and how it
              should be positioned in the market. From there, we build a
              strategy that strengthens brand recognition, improves digital
              visibility and helps your marketing deliver greater value over
              time.
            </p>
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-zinc-300 leading-[1.75]">
              The fact that{" "}
              <span className="font-semibold text-[#f3472e] dark:text-[#ef8229]">
                85% of our clients stay with us
              </span>{" "}
              reflects how we approach this work. Building a strong brand takes
              consistency, clear direction and the willingness to keep evolving.
              It is an ongoing effort to stay relevant, build trust and give
              people more reasons to choose your business.
            </p>
          </div>
        </div>

        {/* Bottom Asymmetric Media + 2x2 Metrics Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch"
        >
          {/* Editorial Photo Card */}
          <div className="lg:col-span-5">
            <div className="group relative aspect-[4/5] lg:aspect-auto lg:min-h-[500px] lg:h-full w-full rounded-3xl overflow-hidden bg-[#090808] border border-slate-200/80 dark:border-white/10 shadow-md">
              <Image
                src="/images/approach-editorial1.png"
                alt="Strategy, Creativity, Growth — Vionsys digital services overview"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-contain object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(9,8,8,0.85)_100%)]"
              />

              {/* Subtle Editorial Spark Accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 40 40"
                className="pointer-events-none absolute right-5 top-5 h-7 w-7 text-white/85"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
              >
                <path d="M12 10L6 4" />
                <path d="M18 16H10" />
                <path d="M15 24L8 29" />
              </svg>
            </div>
          </div>

          {/* 2x2 Minimal Stat Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {STAT_CARDS.map((card, index) => (
              <div
                key={card.id}
                className="group relative rounded-3xl bg-[#f4f4f6] dark:bg-[#111217] border border-slate-200/75 dark:border-white/10 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#f3472e]/45 hover:shadow-[0_12px_36px_rgba(243,71,46,0.15)] dark:hover:border-[#ef8229]/45 dark:hover:shadow-[0_12px_36px_rgba(243,71,46,0.12)]"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#f3472e]/10 text-[#f3472e] border border-[#f3472e]/15 dark:bg-[#ef8229]/15 dark:text-[#ef8229] dark:border-[#ef8229]/25 transition-transform duration-300 group-hover:scale-105">
                    {card.icon}
                  </div>

                  <div className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight tabular-nums text-slate-950 dark:text-white">
                    {counts[index]}
                    <span className="text-[#f3472e] dark:text-[#ef8229]">
                      {card.suffix}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-sm sm:text-[15px] font-medium text-slate-700 dark:text-zinc-300 leading-snug">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
