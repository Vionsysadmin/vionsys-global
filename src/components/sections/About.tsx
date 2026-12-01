"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Value {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const values: Value[] = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Innovation First",
    description: "We continuously explore emerging technologies to deliver solutions that keep our clients ahead of the curve.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Quality Obsessed",
    description: "Every line of code, every design decision, and every deployment goes through rigorous quality assurance.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "People Centric",
    description: "We invest in our team's growth and well-being, knowing that exceptional people create exceptional outcomes.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Integrity Always",
    description: "Transparent communication, honest pricing, and ethical practices form the foundation of every relationship.",
  },
];

const teamMembers = [
  { name: "Sarah Chen", role: "CEO & Co-Founder", initials: "SC" },
  { name: "Marcus Johnson", role: "CTO & Co-Founder", initials: "MJ" },
  { name: "Priya Sharma", role: "VP of Engineering", initials: "PS" },
  { name: "David Rodriguez", role: "VP of Product", initials: "DR" },
  { name: "Emma Thompson", role: "Head of AI/ML", initials: "ET" },
  { name: "James Wilson", role: "Head of Cloud", initials: "JW" },
];

export function About() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );
    const section = document.getElementById("about");
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="relative section-padding overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="gradient-orb orb-1" style={{ top: "0", left: "0" }} />
        <div className="gradient-orb orb-2" style={{ bottom: "0", right: "0" }} />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div
          className={cn(
            "max-w-3xl mb-16 lg:mb-20",
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            About Vionsys Global
          </span>
          <h2
            id="about-heading"
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary mb-6"
          >
            Building Technology
            <br />
            <span className="text-gradient">That Matters</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Founded in 2009, Vionsys Global has grown from a small team of passionate engineers
            into a global technology partner trusted by startups and Fortune 500 companies alike.
            Our mission remains unchanged: deliver exceptional digital solutions that drive real business impact.
          </p>
        </div>

        {/* Values Grid */}
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-20",
            "reveal",
            isVisible ? "visible" : ""
          )}
          role="list"
          aria-label="Company values"
        >
          {values.map((value, index) => (
            <article
              key={value.title}
              className="p-6 bg-surface/90 backdrop-blur-sm border border-border rounded-2xl card-hover"
              role="listitem"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent mb-4">
                {value.icon}
              </div>
              <h3 className="font-display font-semibold text-xl text-primary mb-2">
                {value.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {value.description}
              </p>
            </article>
          ))}
        </div>

        {/* Team & Stats Section */}
        <div
          className={cn(
            "grid lg:grid-cols-2 gap-12 lg:gap-16 items-start",
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          {/* Leadership Team */}
          <div>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-primary mb-8">
              Leadership Team
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {teamMembers.map((member, index) => (
                <div
                  key={member.name}
                  className="group relative aspect-square rounded-2xl overflow-hidden bg-surface border border-border card-hover"
                  style={{ transitionDelay: `${index * 0.05}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="font-display font-semibold text-foreground text-lg mb-1">{member.name}</div>
                      <div className="text-accent text-sm font-medium">{member.role}</div>
                    </div>
                    <div className="flex items-center justify-center h-20 w-20 rounded-full bg-accent text-accent-contrast font-display font-bold text-2xl">
                      {member.initials}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="space-y-6">
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-primary">
              Our Impact in Numbers
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "98%", label: "Client Retention Rate" },
                { value: "24/7", label: "Global Support Coverage" },
                { value: "< 4h", label: "Average Response Time" },
                { value: "40+", label: "Countries Served" },
              ].map((metric, index) => (
                <div
                  key={metric.label}
                  className="p-6 bg-surface/90 backdrop-blur-sm border border-border rounded-2xl card-hover"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                >
                  <div className="font-display font-bold text-4xl sm:text-5xl text-primary mb-1">
                    {metric.value}
                  </div>
                  <div className="text-muted font-medium">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className={cn(
            "mt-16 lg:mt-20 text-center",
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          <Link href="/about">
            <Button variant="secondary" size="lg">
              Learn More About Us
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}