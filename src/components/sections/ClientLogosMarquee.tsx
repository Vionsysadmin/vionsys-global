"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { cn } from "@/lib/utils";

export interface PartnerLogo {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
}

// Configurable partner/client logo rows — add, reorder, or swap paths cleanly here.
export const FIRST_ROW_LOGOS: PartnerLogo[] = [
  {
    id: "neosoft",
    name: "NeoSOFT",
    src: "/images/partners/neosoft.png",
    width: 240,
    height: 76,
  },
  {
    id: "zensar",
    name: "ZenSar Technologies",
    src: "/images/partners/zensar.png",
    width: 240,
    height: 76,
  },
  {
    id: "aexonic",
    name: "Aexonic",
    src: "/images/partners/aexonic.png",
    width: 240,
    height: 76,
  },
  {
    id: "virtusa",
    name: "Virtusa",
    src: "/images/partners/virtusa.png",
    width: 240,
    height: 76,
  },
];

export const SECOND_ROW_LOGOS: PartnerLogo[] = [
  {
    id: "scadea",
    name: "Scadea",
    src: "/images/partners/scadea.png",
    width: 240,
    height: 76,
  },
  {
    id: "infowind",
    name: "Infowind Technologies",
    src: "/images/partners/infowind.png",
    width: 240,
    height: 76,
  },
  {
    id: "nsquare",
    name: "NSquare",
    src: "/images/partners/nsquare.png",
    width: 240,
    height: 76,
  },
  {
    id: "coditas",
    name: "Coditas",
    src: "/images/partners/coditas.png",
    width: 240,
    height: 76,
  },
];

interface MarqueeRowProps {
  logos: PartnerLogo[];
  direction: "rtl" | "ltr";
  isPaused: boolean;
  onLogoHoverChange: (hovered: boolean) => void;
}

function MarqueeRow({
  logos,
  direction,
  isPaused,
  onLogoHoverChange,
}: MarqueeRowProps) {
  // Repeat 3x per half so each 50% segment exceeds wide viewports seamlessly.
  const halfSequence = [...logos, ...logos, ...logos];

  const renderTrackHalf = (halfKey: string, ariaHidden: boolean) => (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-5 sm:gap-6 pr-5 sm:pr-6"
    >
      {halfSequence.map((logo, idx) => (
        <div
          key={`${halfKey}-${logo.id}-${idx}`}
          tabIndex={ariaHidden ? -1 : 0}
          onMouseEnter={() => onLogoHoverChange(true)}
          onMouseLeave={() => onLogoHoverChange(false)}
          onFocus={() => onLogoHoverChange(true)}
          onBlur={() => onLogoHoverChange(false)}
          className={cn(
            "group relative flex h-24 sm:h-28 w-[195px] sm:w-[235px] shrink-0 items-center justify-center rounded-2xl px-5 py-4",
            "bg-white border border-slate-200/90 shadow-sm",
            "dark:bg-[#f4f6f9] dark:border-white/20 dark:shadow-[0_4px_20px_rgba(0,0,0,0.45)]",
            "transition-all duration-300 ease-out cursor-pointer outline-none",
            "hover:scale-[1.06] focus-visible:scale-[1.06]",
            "hover:border-[#ef8229]/75 focus-visible:border-[#ef8229]",
            "hover:shadow-[0_0_32px_rgba(243,71,46,0.28)] dark:hover:shadow-[0_0_32px_rgba(239,130,41,0.38)]"
          )}
        >
          {/* Subtle glowing ring highlight on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent group-hover:ring-[#f3472e]/30 dark:group-hover:ring-[#ef8229]/45 transition-all duration-300"
          />
          <Image
            src={logo.src}
            alt={ariaHidden ? "" : logo.name}
            width={logo.width}
            height={logo.height}
            className="relative z-10 max-h-14 sm:max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative overflow-hidden py-4">
      <div
        className={
          direction === "rtl" ? "animate-marquee-rtl" : "animate-marquee-ltr"
        }
        style={{ animationPlayState: isPaused ? "paused" : "running" }}
      >
        {renderTrackHalf("primary", false)}
        {renderTrackHalf("duplicate", true)}
      </div>
    </div>
  );
}

export function ClientLogosMarquee() {
  const [rowOnePaused, setRowOnePaused] = useState(false);
  const [rowTwoPaused, setRowTwoPaused] = useState(false);

  return (
    <Section
      id="client-logos"
      showBackground={true}
      backgroundIntensity={0.45}
      showGrid={true}
      showOrbs={false}
      showParticles={false}
      padding="lg"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
        <div className="ny7-tag justify-center">
          <span>TRUSTED PARTNERS &amp; CLIENTS</span>
        </div>
        <h2 id="client-logos-heading" className="ny7-h2 tracking-tight">
          Growing Brands Through Meaningful Partnerships
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          We work with businesses across industries to strengthen their brands, improve their digital presence and support their growth through impactful strategy and innovative solutions.
        </p>
      </div>

      {/* Marquee Container with Edge Fades */}
      <div className="relative rounded-3xl border border-border bg-[#f1f5f9] dark:bg-[#08080c] py-6 sm:py-8 overflow-hidden shadow-sm dark:shadow-none">
        {/* Left & Right gradient edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-24 bg-gradient-to-r from-[#f1f5f9] via-[#f1f5f9]/85 to-transparent dark:from-[#08080c] dark:via-[#08080c]/85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-24 bg-gradient-to-l from-[#f1f5f9] via-[#f1f5f9]/85 to-transparent dark:from-[#08080c] dark:via-[#08080c]/85"
        />

        <div className="space-y-2 sm:space-y-3">
          {/* Row 1: Right to Left */}
          <MarqueeRow
            logos={FIRST_ROW_LOGOS}
            direction="rtl"
            isPaused={rowOnePaused}
            onLogoHoverChange={setRowOnePaused}
          />

          {/* Row 2: Left to Right */}
          <MarqueeRow
            logos={SECOND_ROW_LOGOS}
            direction="ltr"
            isPaused={rowTwoPaused}
            onLogoHoverChange={setRowTwoPaused}
          />
        </div>
      </div>
    </Section>
  );
}
