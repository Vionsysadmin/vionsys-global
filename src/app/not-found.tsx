import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description:
    "The page you are looking for could not be found. Explore Vionsys Global services, insights, and contact options.",
};

const QUICK_ROUTES = [
  {
    label: "Services",
    title: "Explore Our Solutions",
    description: "Web design, engineering, branding, marketing, and SEO.",
    href: "/services",
  },
  {
    label: "About",
    title: "Who We Are",
    description: "Learn about our 20+ years of digital leadership.",
    href: "/about",
  },
  {
    label: "Blog",
    title: "Read Our Insights",
    description: "Articles on enterprise AI, strategy, and growth.",
    href: "/blog",
  },
  {
    label: "Contact",
    title: "Start a Conversation",
    description: "Talk directly with our team about your next project.",
    href: "/contact",
  },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background">
        <Section
          id="not-found"
          showBackground={true}
          backgroundIntensity={0.65}
          showGrid={true}
          showOrbs={true}
          showParticles={false}
          padding="none"
          className="pt-32 pb-20 sm:pt-40 sm:pb-28"
        >
          <div className="mx-auto max-w-4xl text-center">
            {/* Status Tag */}
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              <span
                className="h-2 w-2 rounded-full bg-[#f3472e] animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>Error 404 &bull; Page Not Found</span>
            </div>

            {/* Monumental Gradient 404 Numeral */}
            <div
              className="animate-fade-up delay-1 mt-6 font-display font-black tracking-tighter leading-none select-none text-[88px] sm:text-[132px] md:text-[164px] text-gradient"
              aria-hidden="true"
            >
              404
            </div>

            <h1 className="animate-fade-up delay-2 mt-3 font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground">
              This Page Took a Different Route.
            </h1>

            <p className="animate-fade-up delay-3 mt-4 mx-auto max-w-xl text-sm sm:text-base text-foreground-body leading-relaxed">
              The link may have moved, been renamed, or no longer exists. Let&apos;s
              guide you back to the pages that matter.
            </p>

            {/* Primary Actions */}
            <div className="animate-fade-up delay-4 mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/" className="group btn-ny7-primary w-full sm:w-auto">
                <span>Back to Home</span>
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>

              <Link
                href="/contact"
                className="btn-ny7-secondary w-full sm:w-auto"
              >
                <span>Contact Support</span>
              </Link>
            </div>

            {/* Helpful Navigation Grid */}
            <div className="animate-fade-up delay-5 mt-14 pt-10 border-t border-border-subtle">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted-subtle mb-6">
                Popular Destinations
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                {QUICK_ROUTES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-2xl border border-border bg-surface p-5 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_32px_rgba(243,71,46,0.16)] dark:hover:shadow-[0_12px_32px_rgba(239,130,41,0.16)]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                        {item.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all"
                      >
                        &rarr;
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-base text-foreground group-hover:text-accent transition-colors">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
