"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MovableBackground } from "@/components/ui/MovableBackground";

const ANIMATED_WORDS = ["Design.", "Branding.", "Strategy.", "Experience."] as const;

export function Hero() {
  const [activeWordIndex, setActiveWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState<string>(ANIMATED_WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = ANIMATED_WORDS[activeWordIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText === currentWord) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    } else if (isDeleting && displayedText === "") {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setActiveWordIndex((prev) => (prev + 1) % ANIMATED_WORDS.length);
      }, 250);
    } else {
      const stepDelay = isDeleting ? 45 : 85;
      timeoutId = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentWord.slice(0, prev.length - 1)
            : currentWord.slice(0, prev.length + 1)
        );
      }, stepDelay);
    }

    return () => clearTimeout(timeoutId);
  }, [activeWordIndex, displayedText, isDeleting]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-28 pb-20 bg-black">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Movable Interactive Background */}
      <MovableBackground
        intensity={1.2}
        showGrid={true}
        showOrbs={true}
        showParticles={true}
        className="absolute inset-0 -z-10"
      >
        {/* Video overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/40 pointer-events-none" />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
      </MovableBackground>

      <div className="container-ny7 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#00fffc]/10 border border-[#00fffc]/30 text-[#00fffc] text-xs font-bold uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(0,255,252,0.2)]">
            <span className="h-2 w-2 rounded-full bg-[#00fffc] animate-ping" />
            <span>VIONSYS LEADER IN WEBSITE DESIGN AND DIGITAL GROWTH</span>
          </div>

          {/* Main Headline */}
          <h1 className="ny7-h1 text-balance">
            Let&apos;s Tell Your Brand Story Through{" "}
            <span className="relative inline-grid justify-items-start">
              <span
                className="col-start-1 row-start-1 invisible select-none pointer-events-none"
                aria-hidden="true"
              >
                Experience.
                <span className="inline-block w-[3px] sm:w-[4px] h-[0.82em] ml-1 align-middle" />
              </span>
              <span className="col-start-1 row-start-1">
                <span className="sr-only">{ANIMATED_WORDS[activeWordIndex]}</span>
                <span
                  aria-hidden="true"
                  className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#00fffc] to-[#116dff]"
                >
                  {displayedText}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] sm:w-[4px] h-[0.82em] ml-1 align-middle bg-[#00fffc] rounded-full animate-pulse shadow-[0_0_12px_rgba(0,255,252,0.8)]"
                />
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="ny7-body max-w-5xl mx-auto text-xs">
            Vionsys Global exists for that moment. We are a brand strategy and marketing agency working with B2B founders and CMOs in the USA, UAE, UK, and Australia. We build the brands that earn visibility — not just on Google and in search results, but in the conversations, inboxes, and AI queries where your next clients are forming opinions before they ever reach out to anyone.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/contact" className="btn-ny7-primary w-full sm:w-auto">
              <span>GET STARTED</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <a href="tel:+919223001982" className="btn-ny7-secondary w-full sm:w-auto">
              <svg className="h-4 w-4 text-[#00fffc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>CALL +91 9223001982</span>
            </a>
          </div>

          {/* Floating Trust Pills */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-3 gap-3 max-w-3xl mx-auto text-center">
            {[
              { title: "20+ Years", desc: "Digital Experience" },
              { title: "100%", desc: "Client Satisfaction" },
              { title: "VIONSYS", desc: "Global Reach" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0c0c11]/80 backdrop-blur-sm border border-white/10 rounded-xl p-3.5 hover:border-[#00fffc]/40 transition-all animate-fade-up"
                style={{ animationDelay: `${0.3 + idx * 0.1}s` }}
              >
                <div className="text-sm font-bold text-[#00fffc] uppercase tracking-wider">{item.title}</div>
                <div className="text-xs text-[#939393] uppercase tracking-tight mt-0.5">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-up {
          animation: fade-up 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-up:nth-child(1) { animation-delay: 0.1s; }
        .animate-fade-up:nth-child(2) { animation-delay: 0.2s; }
        .animate-fade-up:nth-child(3) { animation-delay: 0.3s; }
        .animate-fade-up:nth-child(4) { animation-delay: 0.4s; }
        .animate-fade-up:nth-child(5) { animation-delay: 0.5s; }
      `}</style>
    </section>
  );
}