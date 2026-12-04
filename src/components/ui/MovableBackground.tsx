"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

interface MovableBackgroundProps {
  className?: string;
  intensity?: number;
  showGrid?: boolean;
  showOrbs?: boolean;
  showParticles?: boolean;
  children?: React.ReactNode;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  animDuration: number;
  animDelay: number;
}

const INITIAL_ORBS = [
  { x: 0.2, y: 0.2, delay: 0 },
  { x: 0.5, y: 0.8, delay: 1000 },
  { x: 0.8, y: 0.2, delay: 2000 },
];

export function MovableBackground({
  className,
  intensity = 1,
  showGrid = true,
  showOrbs = true,
  showParticles = false,
  children,
}: MovableBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const meshRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  const [particles] = useState<Particle[]>(() =>
    showParticles
      ? Array.from({ length: 24 }, (_, i) => {
          const rand = (seed: number) =>
            (((i + 1) * seed * 9301 + 49297) % 233280) / 233280;
          return {
            id: i,
            x: rand(1) * 100,
            y: rand(2) * 100,
            size: rand(3) * 3 + 1,
            opacity: rand(6) * 0.5 + 0.1,
            animDuration: 20 + rand(7) * 20,
            animDelay: rand(8) * 5,
          };
        })
      : []
  );

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Update parallax grid & mesh via DOM refs on mousemove without React re-renders
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !mounted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafPending = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mouseRef.current = {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      };

      if (rafPending) return;
      rafPending = requestAnimationFrame(() => {
        rafPending = 0;
        const { x, y } = mouseRef.current;
        if (gridRef.current) {
          gridRef.current.style.transform = `translate3d(${x * 20 * intensity}px, ${y * 20 * intensity}px, 0)`;
        }
        if (meshRef.current) {
          meshRef.current.style.background = `
            radial-gradient(ellipse 80% 50% at ${x * 100}% ${y * 100}%, rgba(243, 71, 46, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at ${(1 - x) * 100}% ${(1 - y) * 100}%, rgba(34, 79, 163, 0.07) 0%, transparent 50%),
            radial-gradient(ellipse 40% 60% at 50% 50%, rgba(239, 130, 41, 0.04) 0%, transparent 70%)
          `;
        }
      });
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      if (rafPending) cancelAnimationFrame(rafPending);
    };
  }, [intensity, mounted]);

  // Animate orbs only while visible in viewport and motion is enabled
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !showOrbs || !mounted) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animId = 0;
    let inView = false;

    const tick = () => {
      if (!inView) {
        animId = 0;
        return;
      }
      const now = Date.now();
      const mouseInfluenceX = (mouseRef.current.x - 0.5) * 40 * intensity;
      const mouseInfluenceY = (mouseRef.current.y - 0.5) * 40 * intensity;

      INITIAL_ORBS.forEach((orb, i) => {
        const el = orbRefs.current[i];
        if (!el) return;
        const time = now * 0.0003 + orb.delay * 0.001;
        const offsetX = Math.sin(time * (0.7 + i * 0.3)) * 45 + mouseInfluenceX;
        const offsetY = Math.cos(time * (0.5 + i * 0.4)) * 45 + mouseInfluenceY;
        el.style.transform = `translate3d(calc(-50% + ${offsetX.toFixed(1)}px), calc(-50% + ${offsetY.toFixed(1)}px), 0)`;
      });

      animId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !animId) {
          animId = requestAnimationFrame(tick);
        } else if (!inView && animId) {
          cancelAnimationFrame(animId);
          animId = 0;
        }
      },
      { rootMargin: "100px" }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, [intensity, showOrbs, mounted]);

  if (!mounted) {
    return (
      <div
        ref={containerRef}
        className={cn("relative overflow-hidden bg-background", className)}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden bg-background", className)}
    >
      {/* Grid Pattern with parallax */}
      {showGrid && (
        <div
          ref={gridRef}
          className="absolute inset-0 bg-ny7-grid opacity-10 pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(${10 * intensity}px, ${10 * intensity}px, 0)`,
            transition: "transform 0.12s ease-out",
          }}
        />
      )}

      {/* Glow Orbs - GPU composited without React state churn */}
      {showOrbs &&
        INITIAL_ORBS.map((orb, i) => (
          <div
            key={i}
            ref={(el) => {
              orbRefs.current[i] = el;
            }}
            className={cn(
              "absolute rounded-full pointer-events-none transition-opacity duration-1000 will-change-transform",
              i === 0 && "glow-orb-cyan w-[500px] h-[500px]",
              i === 1 && "glow-orb-blue w-[550px] h-[550px]",
              i === 2 && "glow-orb-cyan w-[400px] h-[400px] opacity-50"
            )}
            style={{
              left: `${orb.x * 100}%`,
              top: `${orb.y * 100}%`,
              transform: "translate3d(-50%, -50%, 0)",
            }}
          />
        ))}

      {/* Floating Particles */}
      {showParticles &&
        particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none bg-accent"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              filter: "blur(1px)",
              animation: `float-particle ${p.animDuration}s infinite linear`,
              animationDelay: `${p.animDelay}s`,
            }}
          />
        ))}

      {/* Mesh Gradient Background - CSS based */}
      <div
        ref={meshRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 50%, rgba(243, 71, 46, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 50% 50%, rgba(34, 79, 163, 0.07) 0%, transparent 50%),
            radial-gradient(ellipse 40% 60% at 50% 50%, rgba(239, 130, 41, 0.04) 0%, transparent 70%)
          `,
          transition: "background 0.15s ease-out",
        }}
      />

      {children}

      <style jsx global>{`
        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-120vh) translateX(var(--particle-drift, 0px));
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

// Simpler version for sections - just mesh gradient + grid
export function SectionBackground({
  className,
  mousePos = { x: 0.5, y: 0.5 },
}: {
  className?: string;
  mousePos?: { x: number; y: number };
}) {
  return (
    <div className={cn("absolute inset-0 -z-10 pointer-events-none", className)}>
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(243, 71, 46, 0.09) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at ${(1 - mousePos.x) * 100}% ${(1 - mousePos.y) * 100}%, rgba(34, 79, 163, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 50% 50%, rgba(239, 130, 41, 0.05) 0%, transparent 60%)
          `,
        }}
      />
      <div className="absolute inset-0 bg-ny7-grid opacity-5" />
      <div className="glow-orb-cyan -top-20 -left-20 w-[500px] h-[500px]" />
      <div className="glow-orb-blue top-1/3 -right-20 w-[550px] h-[550px]" />
      <div className="glow-orb-cyan bottom-1/4 left-1/2 w-[400px] h-[400px] opacity-50" />
    </div>
  );
}

// Hook for mouse position tracking (rAF-throttled)
export function useMousePosition() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let latestX = 0.5;
    let latestY = 0.5;

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX / window.innerWidth;
      latestY = e.clientY / window.innerHeight;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        setMousePos({ x: latestX, y: latestY });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return mousePos;
}
