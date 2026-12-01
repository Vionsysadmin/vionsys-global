"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const servicesList = [
  { name: "Web Design", desc: "Sleek, responsive sites that drive conversions", href: "/services#web-design" },
  { name: "Digital Marketing", desc: "Targeted campaigns and measurable ROI", href: "/services#digital-marketing" },
  { name: "Website Maintenance", desc: "24/7 monitoring, security updates & backups", href: "/services#maintenance" },
  { name: "Branding & Visual Identity", desc: "Logos, brand guidelines & distinctive assets", href: "/services#branding" },
  { name: "Search Engine Optimization (SEO)", desc: "Top organic rankings and local dominance", href: "/services#seo" },
  { name: "Professional Photography", desc: "High-impact corporate & commercial visuals", href: "/services#photography" },
];

const industriesList = [
  { name: "Industrial", desc: "Manufacturing, supply chain & construction", href: "/portfolio#industrial" },
  { name: "Real Estate", desc: "Luxury developments, brokers & property groups", href: "/portfolio#real-estate" },
  { name: "Healthcare", desc: "Medical clinics, physical therapy & wellness", href: "/portfolio#healthcare" },
  { name: "Hospitality", desc: "Restaurants, luxury hotels & catering", href: "/portfolio#hospitality" },
  { name: "E-Commerce", desc: "High-growth direct-to-consumer storefronts", href: "/portfolio#ecommerce" },
  { name: "Non-Profit", desc: "Community organizations & mission-driven causes", href: "/portfolio#non-profit" },
];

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-ny7 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group" aria-label="Vionsys Digital Homepage">
          <div className="flex items-center gap-2 font-bold tracking-tight">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#00fffc] tracking-tight drop-shadow-[0_0_15px_rgba(0,255,252,0.6)]">
              VIONSYS
            </span>
            <span className="text-xs sm:text-sm font-black tracking-[0.25em] text-white uppercase px-2 py-0.5 rounded bg-white/10 border border-white/15">
              DIGITAL
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-7 text-xs font-bold tracking-[0.15em] uppercase text-white/90">
          <Link
            href="/about"
            className="hover:text-[#00fffc] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#00fffc] hover:after:w-full after:transition-all"
          >
            ABOUT
          </Link>

          <Link
            href="/portfolio"
            className="hover:text-[#00fffc] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#00fffc] hover:after:w-full after:transition-all"
          >
            PROJECTS
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className="flex items-center gap-1 hover:text-[#00fffc] transition-colors py-2"
            >
              SERVICES
              <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${activeDropdown === "services" ? "rotate-180 text-[#00fffc]" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {activeDropdown === "services" && (
              <div className="absolute top-full -left-20 w-80 bg-[#09090d] border border-white/10 rounded-2xl p-3 shadow-2xl backdrop-blur-xl animate-fade-in">
                <div className="space-y-1">
                  {servicesList.map((s) => (
                    <Link
                      key={s.name}
                      href={s.href}
                      className="block p-2.5 rounded-xl hover:bg-white/5 hover:border hover:border-[#00fffc]/20 transition-all group"
                    >
                      <div className="text-xs font-bold text-white group-hover:text-[#00fffc] tracking-normal uppercase">
                        {s.name}
                      </div>
                      <div className="text-[11px] text-[#939393] lowercase font-normal tracking-normal mt-0.5">
                        {s.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("industries")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              type="button"
              className="flex items-center gap-1 hover:text-[#00fffc] transition-colors py-2"
            >
              INDUSTRIES
              <svg className={`h-3.5 w-3.5 transition-transform duration-200 ${activeDropdown === "industries" ? "rotate-180 text-[#00fffc]" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {activeDropdown === "industries" && (
              <div className="absolute top-full -left-20 w-80 bg-[#09090d] border border-white/10 rounded-2xl p-3 shadow-2xl backdrop-blur-xl animate-fade-in">
                <div className="space-y-1">
                  {industriesList.map((ind) => (
                    <Link
                      key={ind.name}
                      href={ind.href}
                      className="block p-2.5 rounded-xl hover:bg-white/5 hover:border hover:border-[#00fffc]/20 transition-all group"
                    >
                      <div className="text-xs font-bold text-white group-hover:text-[#00fffc] tracking-normal uppercase">
                        {ind.name}
                      </div>
                      <div className="text-[11px] text-[#939393] lowercase font-normal tracking-normal mt-0.5">
                        {ind.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/insights"
            className="hover:text-[#00fffc] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#00fffc] hover:after:w-full after:transition-all"
          >
            NEWS
          </Link>

          <Link
            href="/contact"
            className="hover:text-[#00fffc] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#00fffc] hover:after:w-full after:transition-all"
          >
            CONTACT
          </Link>
        </nav>

        {/* Action Group: Phone & CTA */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="tel:+919223001982"
            className="flex items-center gap-2 text-xs font-bold tracking-widest text-white/90 hover:text-[#00fffc] transition-colors"
          >
            <svg className="h-4 w-4 text-[#00fffc]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+91 9223001982</span>
          </a>

          <Link
            href="/contact"
            className="btn-ny7-primary !py-2.5 !px-5 !text-xs font-bold tracking-widest"
          >
            GET STARTED
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden text-white hover:text-[#00fffc] p-2 focus:outline-none"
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[68px] bg-black/95 backdrop-blur-2xl border-t border-white/10 z-40 p-6 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-4">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-white hover:text-[#00fffc] py-2 border-b border-white/5"
            >
              ABOUT
            </Link>
            <Link
              href="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-white hover:text-[#00fffc] py-2 border-b border-white/5"
            >
              PROJECTS
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-white hover:text-[#00fffc] py-2 border-b border-white/5"
            >
              SERVICES
            </Link>
            <div className="pl-4 space-y-2 py-1">
              {servicesList.map((s) => (
                <Link
                  key={s.name}
                  href={s.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-[#939393] hover:text-[#00fffc]"
                >
                  • {s.name}
                </Link>
              ))}
            </div>
            <Link
              href="/portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-white hover:text-[#00fffc] py-2 border-b border-white/5"
            >
              INDUSTRIES
            </Link>
            <Link
              href="/insights"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-white hover:text-[#00fffc] py-2 border-b border-white/5"
            >
              NEWS & INSIGHTS
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold tracking-wider text-white hover:text-[#00fffc] py-2 border-b border-white/5"
            >
              CONTACT
            </Link>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <a
              href="tel:+919223001982"
              className="flex items-center justify-center gap-2 text-sm font-bold tracking-wider text-[#00fffc] py-3 rounded-full border border-[#00fffc]/30"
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
