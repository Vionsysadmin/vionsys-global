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
    <footer className="bg-black text-[#d6dcdc] border-t border-white/10 relative overflow-hidden" role="contentinfo">
      {/* Background subtle glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00fffc]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#116dff]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-ny7 pt-16 sm:pt-20 pb-12 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2 group" aria-label="Vionsys Digital Home">
              <span className="text-3xl font-extrabold text-[#00fffc] tracking-tight drop-shadow-[0_0_15px_rgba(0,255,252,0.6)]">
                VIONSYS
              </span>
              <span className="text-xs sm:text-sm font-black tracking-[0.25em] text-white uppercase px-2 py-0.5 rounded bg-white/10 border border-white/15">
                DIGITAL
              </span>
            </Link>

            <p className="text-sm text-[#939393] max-w-sm leading-relaxed">
              Vionsys Digital is a premier website design and digital strategy agency with over 20 years of experience. We build high-performance websites, strategic branding, and scalable marketing solutions for businesses nationwide.
            </p>

            <div className="space-y-2 text-sm text-[#d6dcdc]">
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-[#00fffc] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>20 West Street, New York, NY 10004</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-[#00fffc] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919223001982" className="hover:text-[#00fffc] transition-colors">+91 9223001982</a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-[#00fffc] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:hello@vionsysglobal.com" className="hover:text-[#00fffc] transition-colors">hello@vionsysglobal.com</a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { name: "Instagram", href: "https://instagram.com/vionsysdigital" },
                { name: "LinkedIn", href: "https://linkedin.com/company/vionsysdigital" },
                { name: "Facebook", href: "https://facebook.com/vionsysdigital" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-white/10 hover:border-[#00fffc] text-xs font-semibold text-[#939393] hover:text-[#00fffc] transition-all"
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
            <ul className="space-y-3 text-xs tracking-wider uppercase font-semibold text-[#939393]">
              <li><Link href="/about" className="hover:text-[#00fffc] transition-colors">About</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#00fffc] transition-colors">Projects</Link></li>
              <li><Link href="/services" className="hover:text-[#00fffc] transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#00fffc] transition-colors">Industries</Link></li>
              <li><Link href="/insights" className="hover:text-[#00fffc] transition-colors">News</Link></li>
              <li><Link href="/contact" className="hover:text-[#00fffc] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-5">
              Services
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase font-semibold text-[#939393]">
              <li><Link href="/services#web-design" className="hover:text-[#00fffc] transition-colors">Web Design</Link></li>
              <li><Link href="/services#digital-marketing" className="hover:text-[#00fffc] transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services#maintenance" className="hover:text-[#00fffc] transition-colors">Website Maintenance</Link></li>
              <li><Link href="/services#branding" className="hover:text-[#00fffc] transition-colors">Branding & Identity</Link></li>
              <li><Link href="/services#seo" className="hover:text-[#00fffc] transition-colors">Search Optimization</Link></li>
              <li><Link href="/services#photography" className="hover:text-[#00fffc] transition-colors">Photography</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-2">
              Join Our Mailing List
            </h4>
            <p className="text-xs text-[#939393] leading-relaxed">
              Stay ahead of digital design trends, SEO updates, and growth strategies.
            </p>

            {subscribed ? (
              <div className="p-3 bg-[#00fffc]/10 border border-[#00fffc]/30 rounded-xl text-xs text-[#00fffc]">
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
                    className="w-full px-4 py-2.5 bg-[#121217] border border-[#27272a] focus:border-[#00fffc] rounded-full text-xs text-white placeholder:text-[#666] outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 px-3.5 py-1 bg-[#00fffc] hover:bg-white text-black text-xs font-bold rounded-full transition-all"
                  >
                    Submit
                  </button>
                </div>
                <label className="flex items-start gap-2 cursor-pointer text-[11px] text-[#939393]">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 accent-[#00fffc]"
                  />
                  <span>Yes, subscribe me to your newsletter.</span>
                </label>
              </form>
            )}

            <div className="pt-2">
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-white mb-2">Industries</h5>
              <p className="text-[11px] text-[#939393] leading-relaxed">
                Industrial • Real Estate • Healthcare • Hospitality • E-Commerce • Non-Profit
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717a]">
          <p>© 2026 VIONSYS DIGITAL. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap gap-5 uppercase tracking-wider text-[11px]">
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
            <Link href="/accessibility-statement" className="hover:text-white transition-colors">Accessibility Statement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
