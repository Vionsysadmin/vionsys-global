"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type PurposeCardVariant = "green" | "pink";

export interface PurposeCardPoint {
  label: string;
  detail: string;
}

export interface PurposeCardItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  variant: PurposeCardVariant;
  icon: ReactNode;
  highlights?: string[];
  frontImage?: {
    src: string;
    alt: string;
  };
  backHeadline: string;
  backDescription: string;
  backPoints: PurposeCardPoint[];
}

interface PurposeFlipCardProps {
  item: PurposeCardItem;
  isFlipped: boolean;
  onToggle: () => void;
  className?: string;
  delaySeconds?: number;
  isFeatured?: boolean;
}

const variantStyles: Record<
  PurposeCardVariant,
  {
    frontSurface: string;
    backSurface: string;
    iconBox: string;
    eyebrow: string;
    pill: string;
    indicator: string;
    backPointBorder: string;
    glowDot: string;
  }
> = {
  green: {
    frontSurface:
      "bg-gradient-to-br from-[#eef9f2] via-[#f5fcf8] to-[#e2f4ea] border-emerald-200/85 hover:border-emerald-300 shadow-[0_10px_30px_rgba(16,185,129,0.07)] hover:shadow-[0_16px_40px_rgba(16,185,129,0.14)] dark:from-[#081d15] dark:via-[#0a1511] dark:to-[#06110d] dark:border-emerald-500/25 dark:hover:border-emerald-400/50 dark:shadow-[0_0_28px_rgba(16,185,129,0.08)] dark:hover:shadow-[0_0_38px_rgba(16,185,129,0.18)]",
    backSurface:
      "bg-gradient-to-br from-white via-[#f3fbf6] to-[#e8f6ee] border-emerald-300/90 shadow-[0_16px_40px_rgba(16,185,129,0.12)] dark:from-[#0a2219] dark:via-[#091813] dark:to-[#06110d] dark:border-emerald-400/45 dark:shadow-[0_0_38px_rgba(16,185,129,0.2)]",
    iconBox:
      "bg-emerald-100/90 text-emerald-700 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30",
    eyebrow: "text-emerald-700 dark:text-emerald-300",
    pill:
      "bg-white/80 text-emerald-800 border-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-200 dark:border-emerald-500/25",
    indicator:
      "bg-white/75 text-emerald-800 border-emerald-200/80 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-200 dark:border-emerald-500/30 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950",
    backPointBorder: "border-emerald-200/70 dark:border-emerald-500/20",
    glowDot: "bg-emerald-500/25 dark:bg-emerald-400/20",
  },
  pink: {
    frontSurface:
      "bg-gradient-to-br from-[#fdf1f6] via-[#fef6f9] to-[#fae4ee] border-rose-200/85 hover:border-rose-300 shadow-[0_10px_30px_rgba(244,63,94,0.07)] hover:shadow-[0_16px_40px_rgba(244,63,94,0.14)] dark:from-[#1f0b20] dark:via-[#150b18] dark:to-[#100713] dark:border-fuchsia-500/25 dark:hover:border-pink-400/50 dark:shadow-[0_0_28px_rgba(217,70,239,0.08)] dark:hover:shadow-[0_0_38px_rgba(236,72,153,0.18)]",
    backSurface:
      "bg-gradient-to-br from-white via-[#fef4f8] to-[#f9e8f0] border-rose-300/90 shadow-[0_16px_40px_rgba(244,63,94,0.12)] dark:from-[#240d26] dark:via-[#170b1a] dark:to-[#100713] dark:border-pink-400/45 dark:shadow-[0_0_38px_rgba(236,72,153,0.2)]",
    iconBox:
      "bg-rose-100/90 text-rose-700 border-rose-200/80 dark:bg-fuchsia-500/15 dark:text-pink-300 dark:border-fuchsia-500/30",
    eyebrow: "text-rose-700 dark:text-pink-300",
    pill:
      "bg-white/80 text-rose-800 border-rose-200/80 dark:bg-fuchsia-500/10 dark:text-pink-200 dark:border-fuchsia-500/25",
    indicator:
      "bg-white/75 text-rose-800 border-rose-200/80 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600 dark:bg-fuchsia-500/10 dark:text-pink-200 dark:border-fuchsia-500/30 dark:group-hover:bg-pink-400 dark:group-hover:text-slate-950",
    backPointBorder: "border-rose-200/70 dark:border-fuchsia-500/20",
    glowDot: "bg-rose-500/25 dark:bg-fuchsia-400/20",
  },
};

export function PurposeFlipCard({
  item,
  isFlipped,
  onToggle,
  className,
  delaySeconds = 0,
  isFeatured = false,
}: PurposeFlipCardProps) {
  const styles = variantStyles[item.variant];

  return (
    <div
      className={cn("perspective-1200 flex flex-col w-full h-full", className)}
      style={{ transitionDelay: `${delaySeconds}s` }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? `${item.title} details open. Click or press Enter to flip back.`
            : `${item.title}. Click or press Enter to explore details.`
        }
        className="group relative flex-1 flex flex-col w-full text-left cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div
          className={cn(
            "preserve-3d relative flex-1 grid w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            !isFlipped && "group-hover:-translate-y-1",
            isFlipped && "rotate-y-180"
          )}
        >
          {/* Front Face */}
          <div
            aria-hidden={isFlipped}
            className={cn(
              "backface-hidden col-start-1 row-start-1 relative w-full h-full rounded-3xl border p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300",
              styles.frontSurface,
              isFlipped && "pointer-events-none"
            )}
          >
            {/* Subtle corner ambient orb */}
            <div
              className={cn(
                "pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl transition-transform duration-500 group-hover:scale-125",
                styles.glowDot
              )}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div
                  className={cn(
                    "inline-flex h-12 w-12 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105",
                    styles.iconBox
                  )}
                >
                  {item.icon}
                </div>

                <span
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-[0.18em]",
                    styles.eyebrow
                  )}
                >
                  {item.eyebrow}
                </span>
              </div>

              <h3
                className={cn(
                  "font-display font-bold tracking-tight text-slate-900 dark:text-white mb-3",
                  isFeatured ? "text-2xl sm:text-3xl lg:text-4xl" : "text-2xl sm:text-[26px]"
                )}
              >
                {item.title}
              </h3>

              <p
                className={cn(
                  "leading-relaxed text-slate-600 dark:text-zinc-300",
                  isFeatured ? "text-sm sm:text-base max-w-md" : "text-sm sm:text-[15px]"
                )}
              >
                {item.summary}
              </p>

              {item.highlights && item.highlights.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
                        styles.pill
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {item.frontImage && (
                <div className="relative mt-6 w-full aspect-[16/9] rounded-2xl overflow-hidden border border-emerald-200/80 dark:border-emerald-500/25 bg-black shadow-sm dark:shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
                  <Image
                    src={item.frontImage.src}
                    alt={item.frontImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                  />
                </div>
              )}
            </div>

            <div className="relative z-10 pt-6 mt-4 flex items-center justify-between gap-3">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300",
                  styles.indicator
                )}
              >
                <span>Click to explore</span>
                <svg
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>

              <span
                className="text-xs font-medium text-slate-400 dark:text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                Flip card
              </span>
            </div>
          </div>

          {/* Back Face */}
          <div
            aria-hidden={!isFlipped}
            className={cn(
              "backface-hidden rotate-y-180 col-start-1 row-start-1 relative w-full h-full rounded-3xl border p-6 sm:p-7 flex flex-col justify-between overflow-hidden",
              styles.backSurface,
              !isFlipped && "pointer-events-none"
            )}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={cn(
                      "block text-[11px] font-bold uppercase tracking-[0.18em] mb-1",
                      styles.eyebrow
                    )}
                  >
                    {item.title}
                  </span>
                  <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug">
                    {item.backHeadline}
                  </h4>
                </div>

                <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                    styles.pill
                  )}
                >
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
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                  <span>Back</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
                {item.backDescription}
              </p>

              <ul
                className={cn(
                  "pt-1",
                  !isFeatured && item.backPoints.length > 2
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-2"
                    : "space-y-2"
                )}
              >
                {item.backPoints.map((point) => (
                  <li
                    key={point.label}
                    className={cn(
                      "rounded-xl border bg-white/65 dark:bg-black/25 px-3 py-2",
                      styles.backPointBorder
                    )}
                  >
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {point.label}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 dark:text-zinc-400 mt-0.5 leading-snug">
                      {point.detail}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 mt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
              <span>Click anywhere on card to return</span>
              <span aria-hidden="true">&larr;</span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
