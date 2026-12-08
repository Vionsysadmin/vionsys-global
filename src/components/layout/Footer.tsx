"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FooterCertifications } from "@/components/layout/FooterCertifications";

function SocialIcon({ icon }: { icon: "linkedin" | "instagram" | "facebook" | "x" }) {
  switch (icon) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0A66C2" />
          <path
            d="M7.6 10.2h2.1v6.9H7.6v-6.9Zm1.05-3.4a1.22 1.22 0 1 1 0 2.44 1.22 1.22 0 0 1 0-2.44ZM11.2 10.2h2v.95h.03c.28-.53.96-1.1 1.98-1.1 2.12 0 2.51 1.4 2.51 3.21v3.84h-2.09v-3.4c0-.81-.02-1.86-1.13-1.86-1.13 0-1.31.88-1.31 1.8v3.46h-2.09v-6.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <defs>
            <linearGradient id="footerIgGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="35%" stopColor="#D6249F" />
              <stop offset="70%" stopColor="#285AEB" />
              <stop offset="100%" stopColor="#FCAF45" />
            </linearGradient>
            <radialGradient id="footerIgWarm" cx="25%" cy="100%" r="105%">
              <stop offset="0%" stopColor="#FFDC80" />
              <stop offset="28%" stopColor="#F56040" />
              <stop offset="60%" stopColor="#C13584" />
              <stop offset="100%" stopColor="#405DE6" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#footerIgWarm)" />
          <rect
            x="6.2"
            y="6.2"
            width="11.6"
            height="11.6"
            rx="3.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.65"
          />
          <circle cx="12" cy="12" r="2.7" fill="none" stroke="#FFFFFF" strokeWidth="1.65" />
          <circle cx="15.3" cy="8.7" r="0.95" fill="#FFFFFF" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#1877F2" />
          <path
            d="M15.12 13.43l.44-2.88h-2.76V8.68c0-.79.39-1.56 1.63-1.56h1.26V4.67s-1.14-.2-2.24-.2c-2.29 0-3.78 1.38-3.78 3.89v2.19H7.1v2.88h2.57v6.95a10.2 10.2 0 0 0 3.13 0v-6.95h2.32Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#000000" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />
          <path
            d="M16.18 6.4h1.95l-4.26 4.87 5.01 6.63h-3.92l-3.07-4.02-3.51 4.02H6.42l4.55-5.2L6.16 6.4h4.02l2.78 3.67L16.18 6.4Zm-.68 10.33h1.08L9.53 7.51H8.37l7.13 9.22Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
}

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
        baseY: 0.62,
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
        baseY: 0.74,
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
        baseY: 0.86,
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

  // Footer navigation data
  const companyLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const servicesLinks = [
    { label: "Web Design", href: "/services/web-design" },
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "Website Development", href: "/services/website-development" },
    { label: "Branding & Identity", href: "/services/branding" },
    { label: "Search Optimization (SEO)", href: "/services/seo" },
  ];

  const legalLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Accessibility Statement", href: "/accessibility-statement" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ];

  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/company/vionsys-marketing-solutions/?viewAsMember=true", icon: "linkedin" as const },
    { name: "Instagram", href: "https://www.instagram.com/vionsysmarketing/", icon: "instagram" as const },
    { name: "Facebook", href: "https://www.facebook.com/people/Vionsys-Marketing-Solutions-Ltd/61575405767780/", icon: "facebook" as const },
    { name: "X", href: "https://x.com/Vionsyssolution", icon: "x" as const },
  ];

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group/footer bg-background text-foreground-body border-t border-border-subtle relative overflow-hidden"
      role="contentinfo"
    >
      {/* Background subtle glow orbs - theme aware */}
      <div className="glow-orb-cyan top-0 left-1/4 w-96 h-96 opacity-40" />
      <div className="glow-orb-blue bottom-0 right-1/4 w-96 h-96 opacity-40" />

      {/* Mouse-hover orange spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-500 z-0"
      />

      {/* Animated Orange Wave Canvas (reacts dynamically on mouse hover) - PRESERVED EXACTLY */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-85 group-hover/footer:opacity-100 transition-opacity duration-500"
      />

      <div className="container-ny7 pt-16 sm:pt-20 pb-12 sm:pb-14 relative z-10">
        {/* Balanced 4-Column Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.45fr_0.85fr_1.05fr_1.15fr] gap-8 xl:gap-12 items-start pb-10">
          {/* Column 1: Brand Identity + Tagline + Original Circular Social Logos */}
          <div className="space-y-5 md:col-span-2 lg:col-span-1">
            <Link href="/" className="group inline-flex items-center">
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm text-muted-subtle leading-relaxed max-w-[290px]">
              AI infrastructure and enterprise software for organizations that need measurable transformation — not just delivery.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/60 hover:border-accent/60 hover:scale-105 hover:bg-surface-hover transition-all duration-200"
                  aria-label={s.name}
                  title={s.name}
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-1">Company</h4>
            <ul className="space-y-2.5 text-sm tracking-wide font-medium text-muted-subtle">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent transition-colors duration-200 text-foreground-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-1">Services</h4>
            <ul className="space-y-2.5 text-sm tracking-wide font-medium text-muted-subtle">
              {servicesLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent transition-colors duration-200 text-foreground-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-1">Get in Touch</h4>
            <div className="space-y-3 text-sm text-foreground-body">
              <div className="flex items-start gap-2.5">
                <svg className="h-4 w-4 text-accent shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div className="min-w-0">
                  <p className="font-medium text-foreground">Email Us</p>
                  <a href="mailto:info@vionsysglobal.com" className="text-muted-subtle hover:text-accent transition-colors block truncate">info@vionsysglobal.com</a>
                  {/* <a href="mailto:sales@vionsysglobal.com" className="text-muted-subtle hover:text-accent transition-colors block mt-0.5 truncate">sales@vionsysglobal.com</a>
                  <a href="mailto:careers@vionsysglobal.com" className="text-muted-subtle hover:text-accent transition-colors block mt-0.5 truncate">careers@vionsysglobal.com</a> */}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <svg className="h-4 w-4 text-accent shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div className="text-xs space-y-0.5">
                  <p className="text-sm font-medium text-foreground">Call Us</p>
                  <a href="tel:+919223001982" className="text-muted-subtle hover:text-accent transition-colors block">+91 9223001982 (India HQ)</a>
                  <a href="tel:+12125550198" className="text-muted-subtle hover:text-accent transition-colors block">+1 (212) 555-0198 (USA)</a>
                  <a href="tel:+442079460123" className="text-muted-subtle hover:text-accent transition-colors block">+44 20 7946 0123 (UK)</a>
                  {/* <a href="tel:+97145550198" className="text-muted-subtle hover:text-accent transition-colors block">+971 4 555 0198 (UAE)</a> */}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section - Full Width */}
        {/* <div className="mb-16 p-6 sm:p-8 bg-surface-muted/50 border border-border-subtle rounded-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 lg:gap-10 items-center">
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-1">Stay Informed</h4>
              <p className="text-sm text-muted leading-relaxed max-w-xl">
                Get insights on digital strategy, brand growth, and technology trends delivered to your inbox. No spam, unsubscribe anytime.
              </p>
            </div>

            <div className="w-full lg:w-[380px]">
              {subscribed ? (
                <div className="p-4 bg-accent/10 border border-accent/30 rounded-xl text-sm text-accent flex items-center gap-3">
                  <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Thank you for subscribing! You&apos;ll hear from us soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-surface border border-border focus:border-accent focus:outline-none rounded-full text-sm text-foreground placeholder:text-muted-subtle transition-all pr-36"
                    />
                    <button
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-1.5 bg-accent hover:bg-accent-hover text-accent-contrast text-xs font-bold rounded-full transition-all whitespace-nowrap"
                    >
                      Subscribe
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
                    <span>I agree to receive marketing communications and accept the <Link href="/privacy-policy" className="underline hover:text-accent transition-colors">Privacy Policy</Link>.</span>
                  </label>
                  {subscribeError && (
                    <p className="text-[11px] text-red-500" role="alert">
                      {subscribeError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div> */}

        {/* Merged Bottom Wave Band: Certifications & Partnerships + Legal & Copyright */}
        <div className="pt-6 border-t border-border-subtle space-y-6">
          {/* <FooterCertifications /> */}

          {/* Legal & Copyright */}
          <div className="pt-6 border-t border-border-subtle/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-subtle">
            <p className="text-foreground/75">© {new Date().getFullYear()} VIONSYS GLOBAL. ALL RIGHTS RESERVED.</p>
            <div className="flex flex-wrap gap-6 uppercase tracking-wider text-[11px]">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-foreground transition-colors duration-200 text-muted-subtle"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Monumental Full-Width Display Wordmark wrapper kept hidden when empty so canvas wave aligns with bottom section */}
        <div
          ref={wordmarkRef}
          className="hidden select-none overflow-hidden"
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
              y="146"
              textAnchor="middle"
              textLength="1392"
              lengthAdjust="spacingAndGlyphs"
              className="fill-foreground/90 uppercase transition-opacity duration-500 group-hover/footer:opacity-20"
              style={{
                fontFamily: "'Tinos', 'Times New Roman', Georgia, serif",
                fontSize: "136px",
                fontWeight: 700,
                letterSpacing: "0.02em",
              }}
            >
              {/* VIONSYS GLOBAL */}
            </text>
            {/* Hover Orange Wave Gradient Wordmark */}
            <text
              x="700"
              y="146"
              textAnchor="middle"
              textLength="1392"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footerWordmarkOrangeWave)"
              className="uppercase opacity-0 group-hover/footer:opacity-100 transition-opacity duration-500"
              style={{
                fontFamily: "'Tinos', 'Times New Roman', Georgia, serif",
                fontSize: "136px",
                fontWeight: 700,
                letterSpacing: "0.02em",
                filter: "drop-shadow(0 0 24px rgba(243, 71, 46, 0.38))",
              }}
            >
              {/* VIONSYS GLOBAL */}
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}