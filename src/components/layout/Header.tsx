"use client";

import { Suspense, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const servicesList = [
  { name: "Web Design", desc: "Sleek, responsive sites that drive conversions", href: "/services/web-design" },
  { name: "Digital Marketing", desc: "Targeted campaigns and measurable ROI", href: "/services/digital-marketing" },
  { name: "Website Development", desc: "Fast, scalable full-stack web engineering", href: "/services/website-development" },
  { name: "Branding & Visual Identity", desc: "Logos, brand guidelines & distinctive assets", href: "/services/branding" },
  { name: "Search Engine Optimization (SEO)", desc: "Top organic rankings and AI search visibility", href: "/services/seo" },
  // { name: "Professional Photography", desc: "High-impact corporate & commercial visuals", href: "/services#photography" },
];

interface DesktopNavContentProps {
  pathname: string | null;
  activeDropdown: string | null;
  setActiveDropdown: (value: string | null) => void;
}

function DesktopNavContent({
  pathname,
  activeDropdown,
  setActiveDropdown,
}: DesktopNavContentProps) {
  return (
    <nav
      aria-label="Primary Navigation"
      className="hidden lg:flex items-center gap-6 xl:gap-8 px-6 xl:px-8 py-2.5 rounded-full bg-[var(--pill-bg)] backdrop-blur-md border border-border-subtle shadow-[0_4px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.6)] text-[13px] font-normal tracking-[0.1em] uppercase text-foreground/90"
    >
      <Link
        href="/"
        className={`transition-colors py-0.5 whitespace-nowrap ${
          pathname === "/" ? "text-accent" : "hover:text-accent"
        }`}
      >
        HOME
      </Link>

      <Link
        href="/about"
        className={`transition-colors py-0.5 whitespace-nowrap ${
          pathname === "/about" ? "text-accent" : "hover:text-accent"
        }`}
      >
        ABOUT
      </Link>

      {/* Services Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setActiveDropdown("services")}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <Link
          href="/services"
          className={`flex items-center gap-1.5 transition-colors py-0.5 whitespace-nowrap ${
            pathname?.startsWith("/services") ? "text-accent" : "hover:text-accent"
          }`}
        >
          <span>SERVICES</span>
          <svg
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              activeDropdown === "services" ? "rotate-180 text-accent" : "text-foreground/70"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 9l-7 7-7-7" />
          </svg>
        </Link>

        {activeDropdown === "services" && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-80">
            <div className="bg-surface/95 border border-border rounded-2xl p-3 shadow-2xl backdrop-blur-xl">
              <div className="space-y-1">
                {servicesList.map((s) => (
                  <Link
                    key={s.name}
                    href={s.href}
                    className="block p-2.5 rounded-xl hover:bg-surface-hover hover:border-accent/20 border border-transparent transition-all group"
                  >
                    <div className="text-xs font-bold text-foreground group-hover:text-accent tracking-normal uppercase">
                      {s.name}
                    </div>
                    <div className="text-[11px] text-muted lowercase font-normal tracking-normal mt-0.5">
                      {s.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <Link
        href="/blog"
        className={`transition-colors py-0.5 whitespace-nowrap ${
          pathname?.startsWith("/blog") ? "text-accent" : "hover:text-accent"
        }`}
      >
        BLOG
      </Link>

      <Link
        href="/contact"
        className={`transition-colors py-0.5 whitespace-nowrap ${
          pathname === "/contact" ? "text-accent" : "hover:text-accent"
        }`}
      >
        CONTACT
      </Link>
    </nav>
  );
}

function DesktopNavWithPathname({
  activeDropdown,
  setActiveDropdown,
}: Omit<DesktopNavContentProps, "pathname">) {
  const pathname = usePathname();
  return (
    <DesktopNavContent
      pathname={pathname}
      activeDropdown={activeDropdown}
      setActiveDropdown={setActiveDropdown}
    />
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-[var(--header-bg)] backdrop-blur-md border-b border-border-subtle shadow-[0_4px_30px_rgba(0,0,0,0.18)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3.5"
        : "bg-transparent py-5"
        }`}
    >
      <div className="container-ny7 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center group shrink-0" aria-label="Vionsys Digital Homepage">
          <BrandLogo size="header" priority />
        </Link>

        {/* Desktop Pill Navigation wrapped in Suspense for Cache Components */}
        <Suspense
          fallback={
            <DesktopNavContent
              pathname={null}
              activeDropdown={activeDropdown}
              setActiveDropdown={setActiveDropdown}
            />
          }
        >
          <DesktopNavWithPathname
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
          />
        </Suspense>

        {/* Action Group: Theme Toggle, Phone & CTA */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          <ThemeToggle />

          <a
            href="tel:+919223001982"
            className="hidden xl:flex items-center gap-2 text-xs font-bold tracking-widest text-foreground/90 hover:text-accent transition-colors whitespace-nowrap"
          >
            <svg className="h-4 w-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+91 9223001982</span>
          </a>

          <Link
            href="/contact"
            className="btn-ny7-primary !py-2.5 !px-5 !text-xs font-bold tracking-widest whitespace-nowrap"
          >
            GET STARTED
          </Link>
        </div>

        {/* Mobile Actions: Theme Toggle + Hamburger */}
        <div className="flex lg:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-foreground hover:text-accent p-2 focus:outline-none"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[76px] bg-background/95 backdrop-blur-2xl border-t border-border-subtle z-40 p-6 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-foreground hover:text-accent py-2 border-b border-border-faint"
            >
              HOME
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-foreground hover:text-accent py-2 border-b border-border-faint"
            >
              ABOUT
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-foreground hover:text-accent py-2 border-b border-border-faint"
            >
              SERVICES
            </Link>
            <div className="pl-4 space-y-2 py-1">
              {servicesList.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-muted hover:text-accent"
                >
                  • {s.name}
                </Link>
              ))}
            </div>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-foreground hover:text-accent py-2 border-b border-border-faint"
            >
              BLOG
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-foreground hover:text-accent py-2 border-b border-border-faint"
            >
              CONTACT
            </Link>
          </div>

          <div className="pt-6 border-t border-border-subtle space-y-4">
            <a
              href="tel:+919223001982"
              className="flex items-center justify-center gap-2 text-sm font-bold tracking-wider text-accent py-3 rounded-full border border-accent/30"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 9223001982
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-ny7-primary w-full text-center"
            >
              GET STARTED
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
