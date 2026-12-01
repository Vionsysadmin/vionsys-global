"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/insights" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? "bg-[#f7f8f9]/95 backdrop-blur-md border-b border-[#dce2e5] shadow-[0_4px_24px_rgba(17,45,56,0.06)] py-2.5"
          : "bg-transparent py-0"
      }`}
    >
      <div className="container-ny7 flex items-center justify-between min-h-[64px]">
        {/* Logo - Minimal Stacked Wordmark */}
        <Link href="/" className="flex items-center group py-2.5" aria-label="Vionsys Global Homepage">
          <div className="flex flex-col leading-[0.95] font-bold tracking-tight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
            <span className="text-base sm:text-lg font-extrabold text-[#112d38] tracking-[-0.02em] lowercase">
              vionsys
            </span>
            <span className="text-[10px] font-bold tracking-[0.22em] text-[#165b6d] uppercase">
              global
            </span>
          </div>
        </Link>

        {/* Desktop Navigation - Dead-Center Chamfered Trapezoid Tab */}
        <div
          className={`hidden xl:block xl:absolute xl:left-1/2 xl:-translate-x-1/2 transition-[top,transform] duration-500 ${
            isScrolled
              ? "xl:top-1/2 xl:-translate-y-1/2"
              : "xl:top-0 chamfer-tab-frame shadow-[0_8px_28px_rgba(17,45,56,0.06)]"
          }`}
        >
          <nav
            className={`flex items-center gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-[#112d38] px-10 py-3.5 ${
              isScrolled ? "bg-transparent" : "chamfer-tab-inner"
            }`}
          >
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-[#165b6d] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] py-1 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#165b6d] hover:after:w-full after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Action Group: Phone & CTA */}
        <div className="hidden lg:flex items-center gap-5 py-2">
          <a
            href="tel:+919223001982"
            className="flex items-center gap-2 text-xs font-bold tracking-widest text-[#4b5e66] hover:text-[#165b6d] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            <svg className="h-4 w-4 text-[#165b6d]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+91 9223001982</span>
          </a>

          <Link
            href="/contact"
            className="btn-ny7-primary !py-2.5 !px-5 !text-[11px] font-bold tracking-[0.16em]"
          >
            START A CONVERSATION ↗
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden text-[#112d38] hover:text-[#165b6d] p-2 focus:outline-none transition-colors duration-300"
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
      <div
        aria-hidden={!mobileMenuOpen}
        className={`xl:hidden fixed inset-0 top-[64px] bg-[#f7f8f9]/98 backdrop-blur-2xl border-t border-[#dce2e5] z-40 p-6 flex flex-col justify-between overflow-y-auto transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        }`}
      >
        <div className="space-y-4">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xl font-bold uppercase tracking-wider text-[#112d38] hover:text-[#165b6d] transition-colors duration-300 py-2.5 border-b border-[#dce2e5]"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="pt-6 border-t border-[#dce2e5] space-y-4">
          <a
            href="tel:+919223001982"
            className="flex items-center justify-center gap-2 text-sm font-bold tracking-wider text-[#165b6d] py-3 chamfer-sm border border-[#165b6d]/30 bg-white hover:bg-[#165b6d]/5 transition-[background-color,border-color] duration-300"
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
            START A CONVERSATION ↗
          </Link>
        </div>
      </div>
    </header>
  );
}
