"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { MovableBackground, useMousePosition } from "@/components/ui/MovableBackground";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  showBackground?: boolean;
  backgroundIntensity?: number;
  showGrid?: boolean;
  showOrbs?: boolean;
  showParticles?: boolean;
  backgroundVideo?: string;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

export function Section({
  children,
  className,
  id,
  showBackground = true,
  backgroundIntensity = 0.8,
  showGrid = true,
  showOrbs = true,
  showParticles = false,
  backgroundVideo,
  padding = "lg",
}: SectionProps) {
  const mousePos = useMousePosition();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "250px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const paddingClasses = {
    none: "",
    sm: "py-12 sm:py-16 lg:py-20",
    md: "py-16 sm:py-20 lg:py-24",
    lg: "py-20 sm:py-24 lg:py-32",
    xl: "py-24 sm:py-32 lg:py-40",
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn(
        "relative overflow-hidden bg-background border-t border-border-faint",
        paddingClasses[padding],
        className
      )}
      aria-labelledby={id ? `${id}-heading` : undefined}
    >
      {/* Optional Background Video (lazy-loaded near viewport) */}
      {backgroundVideo && (
        <>
          {isVisible && (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-60 light:opacity-80 pointer-events-none"
            >
              <source src={backgroundVideo} type="video/mp4" />
            </video>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/45 to-background/85 pointer-events-none" />
        </>
      )}

      {/* Movable Background */}
      {showBackground && (
        <MovableBackground
          intensity={backgroundIntensity}
          showGrid={showGrid}
          showOrbs={showOrbs}
          showParticles={showParticles}
          className={cn("absolute inset-0", backgroundVideo ? "!bg-transparent pointer-events-none" : "-z-10")}
        >
          {/* Mesh gradient following mouse */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 80% 50% at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(243, 71, 46, 0.08) 0%, transparent 50%),
                radial-gradient(ellipse 60% 40% at ${(1 - mousePos.x) * 100}% ${(1 - mousePos.y) * 100}%, rgba(34, 79, 163, 0.07) 0%, transparent 50%),
                radial-gradient(ellipse 50% 50% at 50% 50%, rgba(239, 130, 41, 0.04) 0%, transparent 60%)
              `,
            }}
          />

          {/* Grid */}
          <div className="absolute inset-0 bg-ny7-grid opacity-5" />

          {/* Static glow orbs */}
          <div className="glow-orb-cyan -top-20 -left-20 w-[500px] h-[500px]" />
          <div className="glow-orb-blue top-1/3 -right-20 w-[550px] h-[550px]" />
          <div className="glow-orb-cyan bottom-1/4 left-1/2 w-[400px] h-[400px] opacity-50" />
        </MovableBackground>
      )}

      <div className="container-ny7 relative z-10">
        <div
          className={cn(
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          {children}
        </div>
      </div>
    </section>
  );
}