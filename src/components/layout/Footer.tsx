"use client";

import { useState } from "react";
import Link from "next/link";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <footer className="bg-[#0c2029] text-slate-300 border-t border-[#1c3b47] relative overflow-hidden" role="contentinfo">
      {/* Subtle atmospheric wash */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container-ny7 pt-16 sm:pt-20 pb-12 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 group" aria-label="Vionsys Global Home">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                VIONSYS
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#2dd4bf] uppercase px-2.5 py-0.5 bg-white/10 border border-white/15 chamfer-sm">
                GLOBAL
              </span>
            </Link>

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Brand First. Growth Always. We are a B2B brand strategy and marketing agency working with founders and CMOs across the USA, UAE, UK, and Australia.
            </p>

            <div className="space-y-2 text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <svg className="h-4 w-4 text-[#2dd4bf] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>502, Tower 1, World Trade Center Kharadi, Pune - 411014 (Pune | USA | Dubai)</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-[#2dd4bf] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href="tel:+13322872075" className="hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">+1 (332) 287-2075</a>
                  <span className="text-slate-500">•</span>
                  <a href="tel:+971543104353" className="hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">+971 54 310 4353</a>
                  <span className="text-slate-500">•</span>
                  <a href="tel:+919223001982" className="hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">+91 9223001982</a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-[#2dd4bf] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@vionsysglobal.com" className="hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">info@vionsysglobal.com</a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {[
                { name: "Instagram", href: "https://instagram.com/vionsysglobal" },
                { name: "LinkedIn", href: "https://linkedin.com/company/vionsysglobal" },
                { name: "Facebook", href: "https://facebook.com/vionsysglobal" },
                { name: "X / Twitter", href: "https://x.com/vionsysglobal" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 bg-white/5 border border-white/15 hover:border-[#2dd4bf] chamfer-sm text-xs font-semibold text-slate-300 hover:text-[#2dd4bf] transition-[border-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              Menu
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase font-semibold text-slate-300">
              <li><Link href="/about" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">About</Link></li>
              <li><Link href="/portfolio" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Work</Link></li>
              <li><Link href="/services" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Services</Link></li>
              <li><Link href="/insights" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Insights</Link></li>
              <li><Link href="/contact" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Contact</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              What We Build
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase font-semibold text-slate-300">
              <li><Link href="/services#brand-identity" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Brand Identity</Link></li>
              <li><Link href="/services#brand-strategy" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Brand Strategy</Link></li>
              <li><Link href="/services#market-presence" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Market Presence</Link></li>
              <li><Link href="/services#brand-growth" className="inline-block hover:text-[#2dd4bf] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">Brand Growth</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-2">
              Join Our Mailing List
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Stay ahead of digital design trends, SEO updates, and growth strategies.
            </p>

            {subscribed ? (
              <div className="p-3 bg-teal-400/15 border border-teal-400/30 chamfer-sm text-xs text-[#2dd4bf] font-semibold animate-fade-in">
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white/10 border border-white/15 focus:border-[#2dd4bf] chamfer-sm text-xs text-white placeholder:text-slate-400 outline-none transition-[border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 px-3.5 py-1 bg-[#2dd4bf] hover:bg-white text-[#0c2029] text-xs font-bold chamfer-sm transition-[background-color,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
                  >
                    Submit
                  </button>
                </div>
                <label className="flex items-start gap-2 cursor-pointer text-[11px] text-slate-300">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 accent-[#2dd4bf]"
                  />
                  <span>Yes, subscribe me to your newsletter.</span>
                </label>
              </form>
            )}

            <div className="pt-2">
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-white mb-2">Regions &amp; Sectors</h5>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                USA • UAE • UK • Australia • B2B SaaS • IT • FinTech • EdTech
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 VIONSYS GLOBAL — A VIONSYS IT SOLUTIONS COMPANY.</p>
          <div className="flex flex-wrap gap-5 uppercase tracking-wider text-[11px]">
            <Link href="/terms-and-conditions" className="hover:text-[#2dd4bf] transition-colors">Terms & Conditions</Link>
            <Link href="/privacy-policy" className="hover:text-[#2dd4bf] transition-colors">Privacy Policy</Link>
            <Link href="/refund-policy" className="hover:text-[#2dd4bf] transition-colors">Refund Policy</Link>
            <Link href="/accessibility-statement" className="hover:text-[#2dd4bf] transition-colors">Accessibility Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
