"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  id: string;
  name: string;
  role: string;
  image: string;
  linkedinUrl?: string;
  bio: string;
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

const leaders: Leader[] = [
  {
    id: "govind-rathod",
    name: "Mr. Govind Rathod",
    role: "Founder & CEO",
    image: "/images/govind-rathod.jpg",
    linkedinUrl: "https://www.linkedin.com/company/vionsys-marketing-solutions/",
    bio: "As the visionary leader behind Vionsys IT Solutions India Pvt. Ltd., Mr. Govind Rathod guides the company's growth through an unwavering dedication to innovation. Focusing closely on emerging technologies and client-centered digital solutions, he keeps Vionsys ahead in modern digital transformation. His strategic guidance inspires teams to push boundaries, deliver meaningful results, and continuously expand Vionsys's capabilities across global domains with a passion for excellence.",
  },
  {
    id: "pankaj-kandhare",
    name: "Mr. Pankaj Kandhare",
    role: "Head of Technical Operations",
    image: "/images/pankaj-kandhare.jpg",
    bio: "Mr. Pankaj Kandhare leads technical operations at Vionsys, combining deep engineering knowledge with a client-focused perspective. He aligns project delivery frameworks with business objectives to ensure smooth, reliable execution. By uniting strategic sales insight with hands-on technical experience, he keeps the organization agile and competitive—driving operational excellence, collaborative problem-solving, and scalable digital outcomes.",
  },
];

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedLeader) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedLeader]);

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
            src="/images/about-hero-bg.jpg"
            alt=""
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
              <span className="block sm:whitespace-nowrap">Telling Your Brand Story</span>
              <span className="block bg-gradient-to-r from-[#f3472e] via-[#ef8229] to-[#224fa3] bg-clip-text text-transparent">
                Through Design
              </span>
            </h1>
            <p className="text-xs sm:text-[13px] text-foreground-body dark:text-zinc-200/95 leading-[1.65]">
              We are Vionsys Global a B2B brand strategy and marketing agency that began with a simple but uncomfortable observation: most B2B companies are spending on marketing for brands that buyers have no particular reason to believe in yet. The campaigns run. The budget moves. The results are fine until they are not. We built Vionsys Global to work upstream of that problem. To ask the harder questions first: what does this brand actually stand for, who is it really for, and what would make a buyer choose it before they have compared it to anyone else? When those questions have clear answers, everything the content, the search strategy, the digital presence works the way it was always supposed to.
            </p>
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

          {/* From Leadership's Desk */}
          <div
            className={cn("reveal",
              isVisible ? "visible" : ""
            )}
          >
            <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground text-center mb-10 lg:mb-12">
              From leadership&apos;s desk
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              {leaders.map((leader, index) => (
                <button
                  key={leader.id}
                  type="button"
                  onClick={() => setSelectedLeader(leader)}
                  className="group relative w-full text-left bg-surface border border-border hover:border-accent/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  style={{ transitionDelay: `${index * 0.1}s` }}
                  aria-label={`View leadership message from ${leader.name}, ${leader.role}`}
                >
                  <div className="p-3 sm:p-4 pb-0">
                    <div className="relative aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-surface-muted">
                      <Image
                        src={leader.image}
                        alt={`${leader.name} — ${leader.role}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 480px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-5">
                    <div>
                      <h4 className="font-display font-bold text-lg sm:text-xl text-foreground group-hover:text-accent transition-colors">
                        {leader.name}
                      </h4>
                      <p className="text-sm text-muted mt-0.5">{leader.role}</p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-blue/10 text-[#224fa3] dark:bg-accent-blue/25 dark:text-[#6b9dff] group-hover:bg-accent group-hover:text-accent-contrast transition-all duration-300"
                    >
                      <svg
                        className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 5v14m-7-7h14" />
                      </svg>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Leader Detail Modal */}
          <dialog
            ref={dialogRef}
            aria-labelledby={dialogTitleId}
            onClose={() => setSelectedLeader(null)}
            onClick={(e) => {
              if (e.target === dialogRef.current) {
                setSelectedLeader(null);
              }
            }}
            className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-2xl bg-surface text-foreground border border-border p-0 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
          >
            {selectedLeader && (
              <div className="relative p-6 sm:p-8 lg:p-10">
                <button
                  type="button"
                  onClick={() => setSelectedLeader(null)}
                  aria-label="Close leadership profile"
                  className="absolute right-4 top-4 sm:right-6 sm:top-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-muted text-muted hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-start">
                  <div className="relative w-full md:w-[270px] lg:w-[290px] shrink-0 aspect-square rounded-2xl overflow-hidden bg-surface-muted border border-border-faint">
                    <Image
                      src={selectedLeader.image}
                      alt={selectedLeader.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 290px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 min-w-0 w-full">
                    <div className="flex items-start justify-between gap-4 pr-12">
                      <div>
                        <h3
                          id={dialogTitleId}
                          className="font-display font-bold text-2xl sm:text-3xl text-foreground"
                        >
                          {selectedLeader.name}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#224fa3] dark:text-[#6b9dff]">
                          {selectedLeader.role}
                        </p>
                      </div>

                      {selectedLeader.linkedinUrl && (
                        <a
                          href={selectedLeader.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${selectedLeader.name} on LinkedIn`}
                          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#0a66c2] dark:text-[#5ba4f5] hover:bg-accent-blue/10 transition-colors"
                        >
                          <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                          </svg>
                        </a>
                      )}
                    </div>

                    <div className="my-4 h-px w-full bg-border" />

                    <p className="text-foreground-body text-sm sm:text-base leading-relaxed">
                      {selectedLeader.bio}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </dialog>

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