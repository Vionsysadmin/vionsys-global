"use client";

import { useEffect, useRef, useState } from "react";
import { Section } from "@/components/layout/Section";
import {
  PurposeFlipCard,
  type PurposeCardItem,
} from "@/components/ui/PurposeFlipCard";
import { cn } from "@/lib/utils";

const PURPOSE_CARDS: PurposeCardItem[] = [
  {
    id: "our-mission",
    eyebrow: "01 / Direction",
    title: "Our Mission",
    summary:
      "To empower businesses through innovative digital solutions, creative thinking, and technology that creates meaningful impact.",
    variant: "green",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" strokeWidth={1.75} />
        <circle cx="12" cy="12" r="5" strokeWidth={1.75} />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
    backHeadline: "Turning Strategy Into Digital Momentum",
    backDescription:
      "We help B2B and growth-stage organizations bridge the gap between brand potential and market trust through purposeful engineering and design.",
    backPoints: [
      {
        label: "Human-First Clarity",
        detail: "Positioning built around real buyer decisions.",
      },
      {
        label: "Scalable Engineering",
        detail: "Fast, resilient architecture engineered for growth.",
      },
      {
        label: "Creative Differentiation",
        detail: "Distinctive brand systems that stand out clearly.",
      },
    ],
  },
  {
    id: "our-vision",
    eyebrow: "02 / Horizon",
    title: "Our Vision",
    summary:
      "To become a trusted digital partner, helping brands grow, innovate, and succeed in an ever-evolving digital world.",
    variant: "pink",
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
          d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12Z"
        />
        <circle cx="12" cy="12" r="3" strokeWidth={1.75} />
      </svg>
    ),
    backHeadline: "Built for Tomorrow's Digital Landscape",
    backDescription:
      "Beyond single launches, we envision enduring client relationships anchored in adaptability, search visibility, and emerging technology.",
    backPoints: [
      {
        label: "Enduring Partnerships",
        detail: "Growing alongside clients year after year.",
      },
      {
        label: "Future-Ready Craft",
        detail: "Evolving cleanly with AI, search, and web standards.",
      },
    ],
  },
  {
    id: "core-values",
    eyebrow: "03 / Foundation",
    title: "Our Core Values",
    summary:
      "Creativity, Transparency, Collaboration, Integrity, and Continuous Improvement define everything we do.",
    variant: "green",
    highlights: [
      "Creativity",
      "Transparency",
      "Collaboration",
      "Integrity",
      "Continuous Improvement",
    ],
    frontImage: {
      src: "/images/core-values-visual.jpg",
      alt: "Step-by-step path from Idea and Planning to Strategy and Success",
    },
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
          d="M12 20.25s-7.5-4.35-7.5-10.125a4.5 4.5 0 0 1 7.5-3.357 4.5 4.5 0 0 1 7.5 3.357C19.5 15.9 12 20.25 12 20.25Z"
        />
      </svg>
    ),
    backHeadline: "Five Principles Guiding Every Engagement",
    backDescription:
      "Our values shape how we communicate, design, write code, and measure accountability with every client team.",
    backPoints: [
      {
        label: "Creativity",
        detail: "Fresh thinking that transforms complex ideas into memorable experiences.",
      },
      {
        label: "Transparency",
        detail: "Clear timelines, honest trade-offs, and open visibility across sprints.",
      },
      {
        label: "Collaboration",
        detail: "Working as an extension of your team from discovery through launch.",
      },
      {
        label: "Integrity",
        detail: "Doing what is right for long-term brand equity—even when it is harder.",
      },
      {
        label: "Continuous Improvement",
        detail: "Refining performance, accessibility, and strategy with real data.",
      },
    ],
  },
  {
    id: "our-approach",
    eyebrow: "04 / Process",
    title: "Our Approach",
    summary:
      "We combine strategy, creativity, technology, and collaboration to transform ideas into meaningful digital experiences.",
    variant: "pink",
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
          d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="m3 12 9 4.5 9-4.5"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="m3 16.5 9 4.5 9-4.5"
        />
      </svg>
    ),
    backHeadline: "From Insight to High-Impact Execution",
    backDescription:
      "Every engagement moves through an integrated loop where research directly informs design and engineering.",
    backPoints: [
      {
        label: "01. Discover",
        detail: "Audit positioning, audience intent, and growth gaps.",
      },
      {
        label: "02. Design",
        detail: "Craft cohesive visual systems and intuitive UX.",
      },
      {
        label: "03. Build",
        detail: "Ship accessible, fast, SEO-ready digital products.",
      },
      {
        label: "04. Evolve",
        detail: "Iterate with analytics and conversion learnings.",
      },
    ],
  },
  {
    id: "why-choose-us",
    eyebrow: "05 / Advantage",
    title: "Why Choose Us",
    summary:
      "We focus on delivering quality, building long-term partnerships, understanding business needs, and creating measurable results.",
    variant: "green",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <circle cx="12" cy="9" r="5" strokeWidth={1.75} />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.75}
          d="m9.5 13.5-1 7.5 3.5-2 3.5 2-1-7.5"
        />
      </svg>
    ),
    backHeadline: "Accountable Outcomes, Never Vanity Metrics",
    backDescription:
      "Clients partner with Vionsys Global because every creative and technical decision is tied directly to business momentum.",
    backPoints: [
      {
        label: "Senior Ownership",
        detail: "Dedicated strategists and engineers from day one.",
      },
      {
        label: "Business Alignment",
        detail: "Roadmaps mapped to revenue and pipeline goals.",
      },
      {
        label: "Quality Craft",
        detail: "Rigorous QA, speed optimization, and clean code.",
      },
      {
        label: "Reliable Support",
        detail: "Proactive post-launch evolution and optimization.",
      },
    ],
  },
];

const CARD_LAYOUT_CLASSES: Record<string, string> = {
  "our-mission": "md:col-span-1 lg:col-span-7 min-h-[340px] sm:min-h-[350px]",
  "our-vision": "md:col-span-1 lg:col-span-5 min-h-[340px] sm:min-h-[350px]",
  "core-values": "md:col-span-2 lg:col-span-6 lg:row-span-2 min-h-[450px] lg:min-h-[680px]",
  "our-approach": "md:col-span-1 lg:col-span-6 min-h-[330px] lg:min-h-[328px]",
  "why-choose-us": "md:col-span-1 lg:col-span-6 min-h-[330px] lg:min-h-[328px]",
};

export function PurposeAndValues() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [isInView, setIsInView] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "40px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggleCard = (id: string) => {
    setFlippedMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <Section
      id="purpose-values"
      showBackground={true}
      backgroundIntensity={0.6}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="lg"
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16 space-y-3">
        <div className="ny7-tag justify-center">
          <span>WHAT DRIVES VIONSYS GLOBAL</span>
        </div>
        <h2 id="purpose-values-heading" className="ny7-h2">
          Our Purpose &amp; Values
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          Explore the principles, mindset, and commitments behind every brand and
          digital product we build. Select any card to flip and discover more.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div ref={gridRef} className="relative max-w-6xl mx-auto">
        {/* Decorative floating squares positioned cleanly at Bento seams */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none select-none z-20"
        >
          <span className="animate-float-subtle absolute left-[58.333%] top-[18%] -translate-x-1/2 -translate-y-1/2 h-5 w-5 rounded-md bg-emerald-300/45 border border-emerald-400/50 dark:bg-emerald-500/20 dark:border-emerald-400/40 backdrop-blur-xs" />
          <span
            className="animate-float-subtle absolute left-[34%] top-[34.5%] -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-[5px] bg-rose-300/45 border border-rose-400/50 dark:bg-fuchsia-500/20 dark:border-pink-400/40 backdrop-blur-xs"
            style={{ animationDelay: "1.4s" }}
          />
          <span
            className="animate-float-subtle absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-lg bg-rose-300/40 border border-rose-400/45 dark:bg-fuchsia-500/20 dark:border-fuchsia-400/35 backdrop-blur-xs"
            style={{ animationDelay: "2.3s" }}
          />
          <span
            className="animate-float-subtle absolute -right-3 top-10 h-4 w-4 rounded-[5px] bg-emerald-300/45 border border-emerald-400/45 dark:bg-emerald-500/20 dark:border-emerald-400/35"
            style={{ animationDelay: "0.8s" }}
          />
          <span
            className="animate-float-subtle absolute -left-3 bottom-12 h-4 w-4 rounded-[5px] bg-rose-300/45 border border-rose-400/45 dark:bg-fuchsia-500/20 dark:border-pink-400/35"
            style={{ animationDelay: "3.1s" }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {PURPOSE_CARDS.map((card, index) => (
            <PurposeFlipCard
              key={card.id}
              item={card}
              isFlipped={Boolean(flippedMap[card.id])}
              onToggle={() => toggleCard(card.id)}
              isFeatured={card.id === "core-values"}
              delaySeconds={index * 0.08}
              className={cn(
                CARD_LAYOUT_CLASSES[card.id],
                "reveal",
                isInView ? "visible" : ""
              )}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
