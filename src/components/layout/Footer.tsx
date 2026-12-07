"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FooterCertifications } from "@/components/layout/FooterCertifications";

function CountryFlag({ id }: { id: "usa" | "uk" | "india" | "uae" }) {
  const cls = "w-6 h-4 rounded-[3px] shrink-0 overflow-hidden ring-1 ring-black/15 dark:ring-white/15";
  switch (id) {
    case "usa":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="1.23" fill="#B22234" />
          <rect y="2.46" width="24" height="1.23" fill="#B22234" />
          <rect y="4.92" width="24" height="1.23" fill="#B22234" />
          <rect y="7.38" width="24" height="1.23" fill="#B22234" />
          <rect y="9.84" width="24" height="1.23" fill="#B22234" />
          <rect y="12.3" width="24" height="1.23" fill="#B22234" />
          <rect y="14.77" width="24" height="1.23" fill="#B22234" />
          <rect width="10.5" height="8.61" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="2" cy="1.7" r="0.45" />
            <circle cx="4.2" cy="1.7" r="0.45" />
            <circle cx="6.4" cy="1.7" r="0.45" />
            <circle cx="8.6" cy="1.7" r="0.45" />
            <circle cx="3.1" cy="3.4" r="0.45" />
            <circle cx="5.3" cy="3.4" r="0.45" />
            <circle cx="7.5" cy="3.4" r="0.45" />
            <circle cx="2" cy="5.1" r="0.45" />
            <circle cx="4.2" cy="5.1" r="0.45" />
            <circle cx="6.4" cy="5.1" r="0.45" />
            <circle cx="8.6" cy="5.1" r="0.45" />
            <circle cx="3.1" cy="6.8" r="0.45" />
            <circle cx="5.3" cy="6.8" r="0.45" />
            <circle cx="7.5" cy="6.8" r="0.45" />
          </g>
        </svg>
      );
    case "uk":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M12 0 V16 M0 8 H24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="3" />
        </svg>
      );
    case "india":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.65" />
          <circle cx="12" cy="8" r="0.45" fill="#000080" />
        </svg>
      );
    case "uae":
      return (
        <svg viewBox="0 0 24 16" className={cls} aria-hidden="true">
          <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
          <rect x="0" y="0" width="6" height="16" fill="#FF0000" />
        </svg>
      );
  }
}

function SocialIcon({ icon }: { icon: "linkedin" | "instagram" | "facebook" | "x" }) {
  switch (icon) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M8 11v5" />
          <path d="M8 8v.01" />
          <path d="M12 16v-5" />
          <path d="M16 16v-3a2 2 0 0 0-4 0" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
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

  const globalPresence = [
    { id: "usa", label: "USA · North Carolina" },
    { id: "uk", label: "UK · London" },
    { id: "india", label: "India · Pune" },
    { id: "uae", label: "UAE · Dubai" },
  ] as const;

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

      <div className="container-ny7 pt-16 sm:pt-20 pb-8 relative z-10">
        {/* Balanced 5-Column Top Row: Brand+Social, Company, Services, Get in Touch, Global Presence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.95fr_1.1fr_1.15fr] gap-8 xl:gap-10 mb-12 items-start">
          {/* Column 1: Brand Identity + Tagline + Circular Social Icons */}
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface/50 text-muted hover:border-accent/60 hover:text-accent hover:bg-surface-hover transition-all duration-200"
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
                  <a href="mailto:sales@vionsysglobal.com" className="text-muted-subtle hover:text-accent transition-colors block mt-0.5 truncate">sales@vionsysglobal.com</a>
                  <a href="mailto:careers@vionsysglobal.com" className="text-muted-subtle hover:text-accent transition-colors block mt-0.5 truncate">careers@vionsysglobal.com</a>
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
                  <a href="tel:+97145550198" className="text-muted-subtle hover:text-accent transition-colors block">+971 4 555 0198 (UAE)</a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 5: Global Presence (Flags + Location Pin + Region Name Only) */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground mb-1">Global Presence</h4>
            <div className="space-y-2.5">
              {globalPresence.map((location) => (
                <div
                  key={location.id}
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface/45 px-3.5 py-2.5 transition-colors duration-200 hover:border-accent/40 hover:bg-surface-hover/60"
                >
                  <CountryFlag id={location.id} />
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 text-[#4f8cff]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span className="text-sm font-medium text-foreground-body whitespace-nowrap">
                    {location.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Partnerships Full-Width Band */}
        <div className="pt-10 border-t border-border-subtle mb-12">
          <FooterCertifications />
        </div>

        {/* Newsletter Section - Full Width */}
        <div className="mb-16 p-6 sm:p-8 bg-surface-muted/50 border border-border-subtle rounded-2xl">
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
        </div>

        {/* Legal & Copyright */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-subtle">
          <p className="text-foreground/60">© {new Date().getFullYear()} VIONSYS GLOBAL. ALL RIGHTS RESERVED.</p>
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

        {/* Monumental Full-Width Display Wordmark (UNION style) - PRESERVED EXACTLY */}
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
              VIONSYS GLOBAL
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
              VIONSYS GLOBAL
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}