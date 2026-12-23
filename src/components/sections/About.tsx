"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Value {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Leader {
  id: "govind-rathod" | "pankaj-kandhare";
  profileLabel: string;
  name: string;
  role: string;
  image: string;
  linkedinUrl?: string;
  bio: string;
  visionLabel: string;
  vision: string;
  highlights: string[];
}

const values: Value[] = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Innovation First",
    description: "Staying curious about emerging technologies and new ideas to create smarter digital solutions that move businesses forward.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Quality Obsessed",
    description: "Every design, strategy and digital solution is shaped by attention to detail, consistency and a commitment to quality.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "People Centric",
    description: "Strong relationships and continuous learning drive our team to create meaningful experiences and better outcomes.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: "Integrity Always",
    description: "Honest communication, transparent processes and ethical practices guide every client relationship.",
  },
];

const leaders: Leader[] = [
  {
    id: "govind-rathod",
    profileLabel: "Leadership Profile",
    name: "Mr. Govind Rathod",
    role: "Founder & CEO",
    image: "/images/govind-rathod.jpg",
    linkedinUrl: "https://www.linkedin.com/company/vionsys-marketing-solutions/",
    bio: "Leading Vionsys IT Solutions India Pvt. Ltd., Mr. Govind Rathod shapes the company's strategic direction, with a focus on emerging technologies, business innovation and long-term client value. His approach to leadership brings technology and business strategy together to create opportunities for growth and meaningful transformation.",
    visionLabel: "Leadership Vision",
    vision:
      "To help ambitious organizations build lasting market relevance through strategic brand development, emerging technologies and digital innovation, creating a stronger foundation for sustainable growth and global impact.",
    highlights: [
      "Strategic Vision & Innovation",
      "Digital Transformation",
      "Global Client Partnerships",
    ],
  },
  {
    id: "pankaj-kandhare",
    profileLabel: "Technical Profile",
    name: "Mr. Pankaj Kandhare",
    role: "Head of Technical Operations",
    image: "/images/pankaj-kandhare.jpg",
    bio: "At the forefront of technical operations at Vionsys, Mr. Pankaj Kandhare brings together engineering expertise and business understanding to align technology solutions with client needs and business goals. His focus lies in strengthening technical delivery, refining execution and building solutions that can scale with evolving business requirements.",
    visionLabel: "Expertise & Operations",
    vision:
      "Combining software architecture, engineering execution and technical sales to turn complex requirements into reliable, scalable digital solutions.",
    highlights: [
      "Technical Operations",
      "Delivery Architecture",
      "Agile Execution & QA",
    ],
  },
];

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLeaderId, setActiveLeaderId] = useState<Leader["id"] | null>(null);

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

  const toggleLeader = (id: Leader["id"]) => {
    setActiveLeaderId((prev) => (prev === id ? null : id));
  };

  const activeLeader = leaders.find((l) => l.id === activeLeaderId) ?? null;

  return (
    <section
      id="about"
      className="relative z-0 overflow-hidden bg-background"
      aria-labelledby="about-heading"
    >
      {/* About Hero Section with Background Image */}
      <div className="relative flex items-center min-h-[460px] lg:min-h-[530px] pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20 overflow-hidden bg-background border-b border-border-faint">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src="/images/about-hero-bg1.jpg"
            alt="aboutus"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right light:invert light:hue-rotate-180 light:brightness-105 light:contrast-95 light:opacity-85"
          />
          <div className="opacity-0 dark:opacity-100 transition-opacity duration-300 absolute inset-0 bg-black/75 md:bg-transparent md:bg-gradient-to-r md:from-black md:from-30% md:via-black/75 md:via-50% md:to-transparent" />
          <div className="opacity-0 light:opacity-100 transition-opacity duration-300 absolute inset-0 bg-white/80 md:bg-transparent md:bg-gradient-to-r md:from-white md:from-35% md:via-white/80 md:via-55% md:to-transparent" />
        </div>

        <div className="container-custom relative z-10 w-full">
          <div
            className={cn(
              "max-w-xl lg:max-w-[560px]",
              "reveal",
              isVisible ? "visible" : ""
            )}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/25 text-accent dark:bg-[#2a1208]/90 dark:border-[#f3472e]/25 dark:text-[#ef8229] text-xs font-medium mb-5">
              <span className="h-2 w-2 rounded-full bg-[#f3472e]" aria-hidden="true" />
              About Vionsys Global
            </span>
            <h1
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] text-foreground mb-5 leading-[1.08] tracking-tight"
            >
              <span className="block sm:whitespace-nowrap">Turning Business Vision Into</span>
              <span className="block bg-gradient-to-r from-[#f3472e] via-[#ef8229] to-[#224fa3] bg-clip-text text-transparent">
                Brand Value
              </span>
            </h1>
            <div className="space-y-3 text-xs sm:text-[13px] text-foreground-body dark:text-zinc-200/95 leading-[1.65]">
              <p className="font-medium text-foreground">
                Vionsys Global is a B2B brand strategy and marketing agency built on the belief that effective marketing begins with a brand people can trust.
              </p>
              <p>
                Many businesses invest in marketing campaigns without first defining what makes their brand different or why customers should choose them. At Vionsys Global, we take a more strategic approach. We begin by understanding your business, identifying what sets your brand apart and defining how you want to connect with your audience. From brand positioning and content marketing to SEO and digital visibility, every effort works towards building a stronger, more recognisable and consistent brand presence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values & Leadership Content */}
      <div className="relative py-16 sm:py-24 lg:py-28">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="gradient-orb orb-1" style={{ top: "0", left: "0" }} />
          <div className="gradient-orb orb-2" style={{ bottom: "0", right: "0" }} />
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        </div>

        <div className="container-custom relative">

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
                className="p-6 bg-surface/90 backdrop-blur-sm border border-border rounded-2xl shadow-sm dark:shadow-none card-hover"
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

          {/* Interactive "From leadership's desk" Section */}
          <div className={cn("reveal", isVisible ? "visible" : "")}>
            <div className="text-center mb-10 lg:mb-12 space-y-2">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Executive Leadership
              </span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
                Leadership That Shapes Our Vision
              </h3>
              <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto">
                Get to know the people behind Vionsys Global, their experience, perspectives and the thinking that drives the work we do.
              </p>
            </div>

            <div
              className={cn(
                "mx-auto transition-[max-width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                activeLeader ? "max-w-6xl" : "max-w-3xl"
              )}
            >
              <div className="flex flex-col md:flex-row items-stretch">
                {(() => {
                  const govind = leaders[0];
                  const pankaj = leaders[1];

                  const renderLeaderCard = (
                    leader: Leader,
                    side: "left" | "right"
                  ) => {
                    const isSelected = activeLeaderId === leader.id;
                    const isCompact =
                      activeLeaderId !== null && !isSelected;

                    const widthClasses =
                      activeLeaderId === null
                        ? side === "left"
                          ? "md:w-[calc(50%-0.75rem)] md:mr-3"
                          : "md:w-[calc(50%-0.75rem)] md:ml-3 mt-6 md:mt-0"
                        : isSelected
                          ? "md:w-[290px] lg:w-[340px] mt-0"
                          : "md:w-[88px] lg:w-[104px] mt-5 md:mt-0";

                    const mobileOrderClass =
                      activeLeaderId === null
                        ? side === "left"
                          ? "order-1"
                          : "order-3"
                        : isSelected
                          ? "order-1"
                          : "order-3";

                    return (
                      <button
                        key={leader.id}
                        type="button"
                        onClick={() => toggleLeader(leader.id)}
                        aria-expanded={isSelected}
                        aria-label={
                          isSelected
                            ? `Collapse ${leader.name} profile`
                            : `Expand ${leader.name}, ${leader.role} profile`
                        }
                        className={cn(
                          "group relative w-full shrink-0 text-left rounded-2xl overflow-hidden border bg-surface transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                          "md:h-[440px] lg:h-[468px] flex flex-col justify-between",
                          side === "left" ? "md:order-1" : "md:order-3",
                          mobileOrderClass,
                          widthClasses,
                          isSelected
                            ? "border-[#f3472e]/65 shadow-[0_20px_50px_rgba(243,71,46,0.18)]"
                            : "border-border hover:border-accent/50 shadow-lg hover:shadow-xl",
                          isCompact && "md:opacity-80 md:hover:opacity-100"
                        )}
                      >
                        {/* Photo Container */}
                        <div
                          className={cn(
                            "transition-all duration-500",
                            isCompact ? "p-3 sm:p-4 md:p-2 md:h-full" : "p-3 sm:p-4 pb-0"
                          )}
                        >
                          <div
                            className={cn(
                              "relative w-full rounded-xl overflow-hidden bg-surface-muted transition-all duration-700",
                              isCompact
                                ? "aspect-[4/4.4] md:aspect-auto md:h-full"
                                : "aspect-[4/4.4] md:aspect-auto md:h-[340px] lg:h-[365px]"
                            )}
                          >
                            <Image
                              src={leader.image}
                              alt={`${leader.name} — ${leader.role}`}
                              fill
                              sizes="(max-width: 768px) 100vw, 360px"
                              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                            />

                            {/* Vertical Overlay Label in Compact Desktop State */}
                            {isCompact && (
                              <div
                                aria-hidden="true"
                                className="hidden md:flex absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 flex-col items-center justify-between py-4 px-2"
                              >
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 border border-white/25 text-white backdrop-blur-sm group-hover:bg-accent group-hover:border-accent transition-colors">
                                  <svg
                                    className="h-3.5 w-3.5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2.2}
                                      d="M12 5v14m-7-7h14"
                                    />
                                  </svg>
                                </span>
                                <span className="[writing-mode:vertical-rl] rotate-180 font-display font-semibold text-sm tracking-wide text-white whitespace-nowrap">
                                  {leader.name}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Card Footer (Name, Role & +/- Toggle) */}
                        <div
                          className={cn(
                            "flex items-center justify-between gap-4 px-5 sm:px-6 py-4 transition-all duration-300",
                            isCompact && "md:hidden"
                          )}
                        >
                          <div className="min-w-0">
                            <h4 className="font-display font-bold text-lg sm:text-xl text-foreground group-hover:text-accent transition-colors truncate">
                              {leader.name}
                            </h4>
                            <p className="text-sm text-muted mt-0.5 truncate">
                              {leader.role}
                            </p>
                          </div>

                          <span
                            aria-hidden="true"
                            className={cn(
                              "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                              isSelected
                                ? "bg-accent text-accent-contrast shadow-[0_0_20px_rgba(243,71,46,0.35)]"
                                : "bg-accent-blue/10 text-[#224fa3] dark:bg-white/10 dark:text-white group-hover:bg-accent group-hover:text-accent-contrast"
                            )}
                          >
                            <svg
                              className="h-4 w-4 transition-transform duration-300"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              {isSelected ? (
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2.2}
                                  d="M5 12h14"
                                />
                              ) : (
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2.2}
                                  d="M12 5v14m-7-7h14"
                                />
                              )}
                            </svg>
                          </span>
                        </div>
                      </button>
                    );
                  };

                  return (
                    <>
                      {/* Slot 1: Govind Rathod (Left) */}
                      {renderLeaderCard(govind, "left")}

                      {/* Slot 2: Dynamic Expanded Info Panel (Expands Right of Govind OR Left of Pankaj) */}
                      <div
                        role="region"
                        aria-live="polite"
                        aria-label={
                          activeLeader
                            ? `${activeLeader.name} detailed profile`
                            : undefined
                        }
                        className={cn(
                          "order-2 md:order-2 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none overflow-hidden",
                          activeLeader
                            ? "mt-5 md:mt-0 md:flex-1 md:mx-5 opacity-100 max-h-[820px] md:h-[440px] lg:h-[468px]"
                            : "max-h-0 md:h-[440px] lg:h-[468px] md:w-0 md:flex-[0_0_0px] opacity-0 pointer-events-none"
                        )}
                      >
                        {activeLeader && (
                          <div
                            key={activeLeader.id}
                            className={cn(
                              "h-full rounded-2xl border border-border bg-surface p-6 sm:p-8 flex flex-col justify-between shadow-xl md:overflow-y-auto",
                              activeLeader.id === "govind-rathod"
                                ? "animate-slide-left"
                                : "animate-slide-right"
                            )}
                          >
                            <div className="space-y-4">
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                    {activeLeader.profileLabel}
                                  </span>
                                  <h4 className="mt-1.5 font-display font-bold text-2xl sm:text-3xl text-foreground">
                                    {activeLeader.name}
                                  </h4>
                                  <p className="text-sm sm:text-base font-medium text-[#224fa3] dark:text-[#6b9dff]">
                                    {activeLeader.role}
                                  </p>
                                </div>

                                <div className="flex items-center gap-2 shrink-0">
                                  {activeLeader.linkedinUrl && (
                                    <a
                                      href={activeLeader.linkedinUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`${activeLeader.name} on LinkedIn`}
                                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-[#0a66c2] dark:text-[#5ba4f5] hover:border-accent transition-colors"
                                    >
                                      <svg
                                        className="h-4 w-4 fill-current"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                      >
                                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                                      </svg>
                                    </a>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => setActiveLeaderId(null)}
                                    aria-label="Collapse expanded profile"
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-muted text-muted hover:border-accent hover:text-accent transition-colors cursor-pointer"
                                  >
                                    <svg
                                      className="h-4 w-4"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      aria-hidden="true"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.2}
                                        d="M5 12h14"
                                      />
                                    </svg>
                                  </button>
                                </div>
                              </div>

                              <div className="h-px w-full bg-border" />

                              <p className="text-sm text-foreground-body leading-relaxed">
                                {activeLeader.bio}
                              </p>

                              <div className="rounded-xl border border-border-faint bg-surface-muted/70 p-4">
                                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent mb-1">
                                  {activeLeader.visionLabel}
                                </div>
                                <p className="text-xs sm:text-sm text-foreground-body leading-relaxed">
                                  {activeLeader.vision}
                                </p>
                              </div>
                            </div>

                            <div className="pt-4 mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-faint">
                              <div className="flex flex-wrap gap-2">
                                {activeLeader.highlights.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-border bg-surface-muted px-3 py-1 text-[11px] font-medium text-foreground-body"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              <span className="text-[11px] font-medium text-muted">
                                Click active photo or &minus; to close
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Slot 3: Pankaj Kandhare (Right) */}
                      {renderLeaderCard(pankaj, "right")}
                    </>
                  );
                })()}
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
      </div>
    </section>
  );
}