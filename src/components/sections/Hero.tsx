"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface StatItem {
  value: string;
  label: string;
}

const stats: StatItem[] = [
  { value: "500+", label: "Projects Delivered" },
  { value: "200+", label: "Global Clients" },
  { value: "50+", label: "Expert Team Members" },
  { value: "15+", label: "Years Experience" },
];

const techStack = [
  "React", "Node.js", "Python", "AWS", "Kubernetes", "AI/ML",
  "TypeScript", "Go", "PostgreSQL", "MongoDB", "GraphQL", "Docker"
];

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20"
      aria-labelledby="hero-heading"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {/* Gradient orbs */}
        <div className="gradient-orb orb-1" style={{ top: "10%", left: "-10%" }} />
        <div className="gradient-orb orb-2" style={{ bottom: "10%", right: "-10%" }} />
        <div className="gradient-orb orb-3" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />

        {/* Grid pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />

        {/* Noise texture */}
        <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03]" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-accent/20 animate-float"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className="container-custom relative py-20 lg:py-32">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-border text-sm font-medium text-primary mb-8",
              "reveal",
              isVisible ? "visible" : ""
            )}
            style={{ transitionDelay: "0.1s" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-accent animate-ping" />
              <span className="relative rounded-full bg-accent" />
            </span>
            Now hiring: Senior Engineers & AI Researchers
          </div>

          {/* Main Headline */}
          <h1
            id="hero-heading"
            className={cn(
              "font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] tracking-tight mb-8",
              "reveal",
              isVisible ? "visible" : ""
            )}
            style={{ transitionDelay: "0.2s" }}
          >
            <span className="block text-primary">Building Digital</span>
            <span className="block text-gradient">Futures</span>
            <span className="block text-primary">That Scale</span>
          </h1>

          {/* Subheadline */}
          <p
            className={cn(
              "text-lg sm:text-xl lg:text-2xl text-muted max-w-3xl mx-auto mb-12 leading-relaxed font-light",
              "reveal",
              isVisible ? "visible" : ""
            )}
            style={{ transitionDelay: "0.3s" }}
          >
            Vionsys Global delivers enterprise-grade digital transformation,
            custom software development, and AI-powered solutions.
            We turn complex challenges into scalable opportunities.
          </p>

          {/* CTA Buttons */}
          <div
            className={cn(
              "flex flex-col sm:flex-row items-center justify-center gap-4 mb-16",
              "reveal",
              isVisible ? "visible" : ""
            )}
            style={{ transitionDelay: "0.4s" }}
          >
            <Link href="/contact">
              <Button size="lg" rightIcon={
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              }>
                Start Your Project
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="secondary" size="lg">
                View Our Work
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div
            className={cn(
              "flex flex-wrap items-center justify-center gap-8 text-sm text-muted",
              "reveal",
              isVisible ? "visible" : ""
            )}
            style={{ transitionDelay: "0.5s" }}
          >
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-accent" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-accent" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>SOC 2 Type II</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-accent" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>GDPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-5 w-5 text-accent" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>99.9% Uptime SLA</span>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div
          className={cn(
            "mt-20 relative",
            "reveal",
            isVisible ? "visible" : ""
          )}
          style={{ transitionDelay: "0.6s" }}
        >
          <div className="relative z-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center relative"
                  style={{ transitionDelay: `${0.7 + index * 0.1}s` }}
                >
                  <div className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted text-sm font-medium">{stat.label}</div>

                  {/* Divider */}
                  {index < stats.length - 1 && (
                    <div className="absolute top-1/2 right-0 h-12 w-px bg-gradient-to-b from-transparent via-border to-transparent -translate-y-1/2 hidden lg:block" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Decorative line */}
          <div className="absolute top-1/2 left-10 right-10 h-px bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2 hidden lg:block" aria-hidden="true" />
        </div>

        {/* Tech Stack Marquee */}
        <div
          className={cn(
            "mt-20 overflow-hidden",
            "reveal",
            isVisible ? "visible" : ""
          )}
          style={{ transitionDelay: "0.8s" }}
          aria-label="Technology stack"
        >
          <div className="flex animate-marquee whitespace-nowrap gap-8 px-4">
            {techStack.flatMap((tech, i) => [
              <span key={`${tech}-${i}-1`} className="px-4 py-2 text-sm font-medium text-primary/60 bg-white/50 backdrop-blur-sm border border-border rounded-full">
                {tech}
              </span>,
              <span key={`${tech}-${i}-2`} className="px-4 py-2 text-sm font-medium text-primary/60 bg-white/50 backdrop-blur-sm border border-border rounded-full">
                {tech}
              </span>,
            ])}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="h-6 w-6 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}