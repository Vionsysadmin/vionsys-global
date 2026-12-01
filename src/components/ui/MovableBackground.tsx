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
  speedX: number;
  speedY: number;
  opacity: number;
  animDuration: number;
  animDelay: number;
}

export function MovableBackground({
  className,
  intensity = 1,
  showGrid = true,
  showOrbs = true,
  showParticles = false,
  children,
}: MovableBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [orbPositions, setOrbPositions] = useState<
    Array<{ x: number; y: number; delay: number }>
  >(() =>
    showOrbs
      ? Array.from({ length: 3 }, (_, i) => ({
        x: 0.2 + i * 0.3,
        y: 0.2 + (i % 2) * 0.6,
        delay: i * 1000,
      }))
      : []
  );
  const [particles] = useState<Particle[]>(() =>
    showParticles
      ? Array.from({ length: 30 }, (_, i) => {
        const rand = (seed: number) =>
          (((i + 1) * seed * 9301 + 49297) % 233280) / 233280;
        return {
          id: i,
          x: rand(1) * 100,
          y: rand(2) * 100,
          size: rand(3) * 3 + 1,
          speedX: (rand(4) - 0.5) * 0.3,
          speedY: (rand(5) - 0.5) * 0.3,
          opacity: rand(6) * 0.5 + 0.1,
          animDuration: 20 + rand(7) * 20,
          animDelay: rand(8) * 5,
        };
      })
      : []
  );
  const mounted = useSyncExternalStore(
    () => () => { },
    () => true,
    () => false
  );
  const animationFrameRef = useRef<number | null>(null);

  // Handle mouse move for parallax effect
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setMousePos({ x, y });
    };

    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Animate orbs with subtle autonomous movement + mouse follow
  useEffect(() => {
    if (!showOrbs || !mounted) return;

    const animateOrbs = () => {
      setOrbPositions((prev) =>
        prev.map((orb, i) => {
          const time = Date.now() * 0.0003 + orb.delay * 0.001;
          const autonomousX = Math.sin(time * (0.7 + i * 0.3)) * 0.15;
          const autonomousY = Math.cos(time * (0.5 + i * 0.4)) * 0.15;

          // Mouse influence
          const mouseInfluenceX = (mousePos.x - 0.5) * 0.08 * intensity;
          const mouseInfluenceY = (mousePos.y - 0.5) * 0.08 * intensity;

          return {
            ...orb,
            x: Math.max(0.05, Math.min(0.95, orb.x + autonomousX + mouseInfluenceX)),
            y: Math.max(0.05, Math.min(0.95, orb.y + autonomousY + mouseInfluenceY)),
          };
        })
      );
      animationFrameRef.current = requestAnimationFrame(animateOrbs);
    };

    animationFrameRef.current = requestAnimationFrame(animateOrbs);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [mousePos, intensity, showOrbs, mounted]);

  // Don't render anything until mounted (avoids prerender issues)
  if (!mounted) {
    return (
      <div
        ref={containerRef}
        className={cn("relative overflow-hidden", className)}
        style={{ backgroundColor: "#000000" }}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundColor: "#000000" }}
    >
      {/* Grid Pattern with parallax */}
      {showGrid && (
        <div
          className="absolute inset-0 bg-ny7-grid opacity-10 pointer-events-none"
          style={{
            transform: `translate(${mousePos.x * 20 * intensity}px, ${mousePos.y * 20 * intensity}px)`,
            transition: "transform 0.1s ease-out",
          }}
        />
      )}

      {/* Glow Orbs - Mouse Following + Autonomous */}
      {showOrbs &&
        orbPositions.map((orb, i) => (
          <div
            key={i}
            className={cn(
              "absolute rounded-full pointer-events-none transition-opacity duration-1000",
              i === 0 && "glow-orb-cyan w-[500px] h-[500px]",
              i === 1 && "glow-orb-blue w-[550px] h-[550px]",
              i === 2 && "glow-orb-cyan w-[400px] h-[400px] opacity-50"
            )}
            style={{
              left: `${orb.x * 100}%`,
              top: `${orb.y * 100}%`,
              transform: "translate(-50%, -50%)",
              transition: "left 0.3s ease-out, top 0.3s ease-out",
            }}
          />
        ))}

      {/* Floating Particles */}
      {showParticles &&
        particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none bg-[#00fffc]"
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
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(0, 255, 252, 0.06) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at ${(1 - mousePos.x) * 100}% ${(1 - mousePos.y) * 100}%, rgba(17, 109, 255, 0.05) 0%, transparent 50%),
            radial-gradient(ellipse 40% 60% at 50% 50%, rgba(0, 136, 203, 0.03) 0%, transparent 70%)
          `,
          transition: "background 0.15s ease-out",
        }}
      />

      {/* Children content */}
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
      {/* Mesh gradient following mouse */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(0, 255, 252, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at ${(1 - mousePos.x) * 100}% ${(1 - mousePos.y) * 100}%, rgba(17, 109, 255, 0.06) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0, 136, 203, 0.04) 0%, transparent 60%)
          `,
        }}
      />

      {/* Grid */}
      <div className="absolute inset-0 bg-ny7-grid opacity-5" />

      {/* Static glow orbs */}
      <div className="glow-orb-cyan -top-20 -left-20 w-[500px] h-[500px]" />
      <div className="glow-orb-blue top-1/3 -right-20 w-[550px] h-[550px]" />
      <div className="glow-orb-cyan bottom-1/4 left-1/2 w-[400px] h-[400px] opacity-50" />
    </div>
  );
}

// Hook for mouse position tracking
export function useMousePosition() {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return mousePos;
}