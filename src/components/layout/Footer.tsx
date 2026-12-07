"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [subscribeError, setSubscribeError] = useState("");

  const footerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  const pointerRef = useRef({
    x: 0.5,
    y: 0.5,
    smoothX: 0.5,
    hover: 0,
    targetHover: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const footer = footerRef.current;
    if (!canvas || !footer) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = footer.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(footer);

    const waves = [
      {
        baseY: 0.78,
        amp: 14,
        freq: 0.0045,
        speed: 0.9,
        phase: 0,
        stroke: "rgba(243, 71, 46, 0.38)",
        fillTop: "rgba(243, 71, 46, 0.16)",
        fillBottom: "rgba(243, 71, 46, 0.02)",
        hoverBoost: 36,
      },
      {
        baseY: 0.83,
        amp: 11,
        freq: 0.0062,
        speed: 1.35,
        phase: 2.1,
        stroke: "rgba(239, 130, 41, 0.55)",
        fillTop: "rgba(239, 130, 41, 0.22)",
        fillBottom: "rgba(243, 71, 46, 0.04)",
        hoverBoost: 46,
      },
      {
        baseY: 0.88,
        amp: 8,
        freq: 0.0085,
        speed: 1.85,
        phase: 4.2,
        stroke: "rgba(243, 71, 46, 0.82)",
        fillTop: "rgba(239, 130, 41, 0.30)",
        fillBottom: "rgba(243, 71, 46, 0.08)",
        hoverBoost: 54,
      },
    ];

    const startTime = performance.now();

    const draw = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const p = pointerRef.current;

      p.hover += (p.targetHover - p.hover) * 0.08;
      p.smoothX += (p.x - p.smoothX) * 0.1;

      ctx.clearRect(0, 0, width, height);

      waves.forEach((w, idx) => {
        const baseY = height * w.baseY;
        const grad = ctx.createLinearGradient(0, baseY - 60, 0, height);
        grad.addColorStop(0, w.fillTop);
        grad.addColorStop(1, w.fillBottom);

        ctx.beginPath();
        const step = 6;
        for (let x = 0; x <= width + step; x += step) {
          const nx = width > 0 ? x / width : 0;
          const dist = nx - p.smoothX;
          const gaussian = Math.exp(-(dist * dist) / 0.032);
          const ripple = Math.sin(Math.abs(dist) * 26 - t * 6.5) * gaussian * 14 * p.hover;
          const lift = -gaussian * w.hoverBoost * p.hover;

          const ambient =
            Math.sin(x * w.freq + t * w.speed + w.phase) *
            (w.amp + p.hover * 10) +
            Math.cos(x * w.freq * 0.55 - t * w.speed * 0.7 + idx) * (w.amp * 0.45);

          const y = baseY + ambient + lift + ripple;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        // Stroke glowing orange crest
        ctx.strokeStyle = w.stroke;
        ctx.lineWidth = 1.4 + p.hover * 1.4;
        ctx.shadowColor = idx === 1 ? "rgba(239, 130, 41, 0.75)" : "rgba(243, 71, 46, 0.75)";
        ctx.shadowBlur = 8 + p.hover * 14;
        ctx.stroke();

        // Fill wave body down to footer bottom
        ctx.shadowBlur = 0;
        ctx.lineTo(width + step, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      });

      if (!reducedMotion) {
        animationId = requestAnimationFrame(draw);
      }
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const footer = footerRef.current;
    if (!footer) return;
    const rect = footer.getBoundingClientRect();
    const x = (e.clientX - rect.left) / Math.max(1, rect.width);
    const y = (e.clientY - rect.top) / Math.max(1, rect.height);
    pointerRef.current.x = Math.max(0, Math.min(1, x));
    pointerRef.current.y = Math.max(0, Math.min(1, y));
    pointerRef.current.targetHover = 1;

    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.background = `radial-gradient(520px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(239, 130, 41, 0.16), rgba(243, 71, 46, 0.08) 40%, transparent 72%)`;
    }
    if (wordmarkRef.current) {
      wordmarkRef.current.style.setProperty("--mx", `${x * 100}%`);
    }
  };

  const handleMouseLeave = () => {
    pointerRef.current.targetHover = 0;
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubscribeError("Please enter a valid email address.");
      return;
    }
    if (!agreed) {
      setSubscribeError("Please check the consent box to subscribe.");
      return;
    }
    setSubscribeError("");
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group/footer bg-background text-foreground-body border-t border-border-subtle relative overflow-hidden"
      role="contentinfo"
    >
      {/* Background subtle glow */}
      <div className="glow-orb-cyan top-0 left-1/4 w-96 h-96 opacity-40" />
      <div className="glow-orb-blue bottom-0 right-1/4 w-96 h-96 opacity-40" />

      {/* Mouse-hover orange spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 z-0"
      />

      {/* Animated Orange Wave Canvas (reacts dynamically on mouse hover) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-85 group-hover/footer:opacity-100 transition-opacity duration-500"
      />

      <div className="container-ny7 pt-16 sm:pt-20 pb-8 relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          {/* Brand & Contact Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex items-center group" aria-label="Vionsys Digital Home">
              <BrandLogo size="footer" />
            </Link>

            <p className="text-sm text-muted max-w-sm leading-relaxed">
              Vionsys Digital is a premier website design and digital strategy agency with over 20 years of experience. We build high-performance websites, strategic branding, and scalable marketing solutions for businesses nationwide.
            </p>

            <div className="space-y-2 text-sm text-foreground-body">
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>502, Tower 1, World Trade Center Kharadi, Pune - 411014</span>
              </div>
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919223001982" className="hover:text-accent transition-colors">+91 9223001982</a>
              </div>
              <div className="flex items-center gap-3">
                <svg className="h-4 w-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@vionsysglobal.com" className="hover:text-accent transition-colors">info@vionsysglobal.com</a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-2">
              {[
                { name: "Instagram", href: "https://www.instagram.com/vionsysmarketing/" },
                { name: "LinkedIn", href: "https://www.linkedin.com/company/vionsys-marketing-solutions/?viewAsMember=true" },
                { name: "Facebook", href: "https://www.facebook.com/people/Vionsys-Marketing-Solutions-Ltd/61575405767780/" },
                { name: "Twitter", href: "https://x.com/Vionsyssolution" },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full border border-border-subtle hover:border-accent text-xs font-semibold text-muted hover:text-accent transition-all"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-5">
              Menu  
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase font-semibold text-muted">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-5">
              Services
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase font-semibold text-muted">
              <li><Link href="/services/web-design" className="hover:text-accent transition-colors">Web Design</Link></li>
              <li><Link href="/services/digital-marketing" className="hover:text-accent transition-colors">Digital Marketing</Link></li>
              <li><Link href="/services/website-development" className="hover:text-accent transition-colors">Website Development</Link></li>
              <li><Link href="/services/branding" className="hover:text-accent transition-colors">Branding &amp; Identity</Link></li>
              <li><Link href="/services/seo" className="hover:text-accent transition-colors">Search Optimization</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-2">
              Join Our Mailing List
            </h4>
            <p className="text-xs text-muted leading-relaxed">
              Stay ahead of digital design trends, SEO updates, and growth strategies.
            </p>

            {subscribed ? (
              <div className="p-3 bg-accent/10 border border-accent/30 rounded-xl text-xs text-accent">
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
                    className="w-full px-4 py-2.5 bg-surface-muted border border-border focus:border-accent rounded-full text-xs text-foreground placeholder:text-muted-subtle outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 px-3.5 py-1 bg-accent hover:bg-accent-hover text-accent-contrast text-xs font-bold rounded-full transition-all"
                  >
                    Submit
                  </button>
                </div>
                <label className="flex items-start gap-2 cursor-pointer text-[11px] text-muted">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => {
                      setAgreed(e.target.checked);
                      if (e.target.checked) setSubscribeError("");
                    }}
                    className="mt-0.5 accent-accent"
                  />
                  <span>Yes, subscribe me to your newsletter.</span>
                </label>
                {subscribeError && (
                  <p className="text-[11px] text-red-500" role="alert">
                    {subscribeError}
                  </p>
                )}
              </form>
            )}

            <div className="pt-2">
              <h5 className="text-[11px] font-bold uppercase tracking-widest text-foreground mb-2">Industries</h5>
              <p className="text-[11px] text-muted leading-relaxed">
                Industrial • Real Estate • Healthcare • Hospitality • E-Commerce • Non-Profit
              </p>
            </div>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-subtle">
          <p>© 2026 VIONSYS GLOBAL. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap gap-5 uppercase tracking-wider text-[11px]">
            <Link href="/terms-and-conditions" className="hover:text-foreground transition-colors">Terms &amp; Conditions</Link>
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/refund-policy" className="hover:text-foreground transition-colors">Refund Policy</Link>
            <Link href="/accessibility-statement" className="hover:text-foreground transition-colors">Accessibility Statement</Link>
          </div>
        </div>

        {/* Monumental Full-Width Display Wordmark (UNION style) */}
        <div
          ref={wordmarkRef}
          className="mt-10 sm:mt-14 pt-2 select-none overflow-hidden"
          aria-label="Vionsys Global"
        >
          <svg
            viewBox="0 0 1400 170"
            className="w-full h-auto block overflow-visible"
            role="img"
            aria-label="VIONSYS GLOBAL"
          >
            <defs>
              <linearGradient id="footerWordmarkOrangeWave" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(243, 71, 46)" />
                <stop offset="50%" stopColor="rgb(239, 130, 41)" />
                <stop offset="100%" stopColor="rgb(243, 71, 46)" />
              </linearGradient>
            </defs>
            {/* Base Monumental Wordmark */}
            <text
              x="700"
              y="144"
              textAnchor="middle"
              textLength="1392"
              lengthAdjust="spacingAndGlyphs"
              className="fill-foreground/90 font-display font-black uppercase tracking-tight transition-opacity duration-500 group-hover/footer:opacity-20"
              style={{ fontSize: "120px", fontWeight: 900 }}
            >
              VIONSYS GLOBAL
            </text>
            {/* Hover Orange Wave Gradient Wordmark */}
            <text
              x="700"
              y="144"
              textAnchor="middle"
              textLength="1392"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footerWordmarkOrangeWave)"
              className="font-display font-black uppercase tracking-tight opacity-0 group-hover/footer:opacity-100 transition-opacity duration-500"
              style={{
                fontSize: "120px",
                fontWeight: 900,
                filter: "drop-shadow(0 0 24px rgba(243, 71, 46, 0.38))",
              }}
            >
              VIONSYS GLOBAL
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
