import Link from "next/link";
import { cn } from "@/lib/utils";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Blog", href: "/insights" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Digital Transformation", href: "/services/digital-transformation" },
    { name: "Custom Software Development", href: "/services/custom-software" },
    { name: "Cloud Solutions", href: "/services/cloud" },
    { name: "AI & Machine Learning", href: "/services/ai-ml" },
    { name: "Mobile App Development", href: "/services/mobile" },
    { name: "Web Development", href: "/services/web" },
  ],
  industries: [
    { name: "Healthcare", href: "/industries/healthcare" },
    { name: "Finance & FinTech", href: "/industries/fintech" },
    { name: "E-commerce", href: "/industries/ecommerce" },
    { name: "Education", href: "/industries/education" },
    { name: "Manufacturing", href: "/industries/manufacturing" },
    { name: "Logistics", href: "/industries/logistics" },
  ],
  resources: [
    { name: "Case Studies", href: "/portfolio" },
    { name: "Whitepapers", href: "/resources/whitepapers" },
    { name: "Webinars", href: "/resources/webinars" },
    { name: "Documentation", href: "/docs" },
    { name: "API Reference", href: "/api-docs" },
    { name: "Support", href: "/support" },
  ],
};

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/company/vionsysglobal", icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  )},
  { name: "Twitter", href: "https://twitter.com/vionsysglobal", icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )},
  { name: "GitHub", href: "https://github.com/vionsysglobal", icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  )},
  { name: "Dribbble", href: "https://dribbble.com/vionsysglobal", icon: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12C24 5.373 18.627 0 12 0zm6.644 15.286c-.735 2.124-2.47 3.654-4.802 3.654-2.24 0-3.968-1.485-4.714-3.458.918-.483 1.787-1.073 2.537-1.771.747-.699 1.484-1.44 2.177-2.227C11.632 8.317 12.72 7.26 14.234 7.26c1.38 0 2.47.972 2.767 2.154-.899 1.062-1.65 2.34-1.95 3.872zm-4.726-3.472c.668 1.707 2.01 2.859 3.527 2.859 1.733 0 3.088-1.395 3.37-3.219H13.918zM12 4.5c-1.705 0-3.143 1.364-3.497 3.143h6.993C15.143 5.864 13.705 4.5 12 4.5z"/>
    </svg>
  )},
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white" role="contentinfo">
      {/* Gradient orbs background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="gradient-orb orb-1" />
        <div className="gradient-orb orb-2" />
      </div>

      <div className="container-custom relative py-16 lg:py-24">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1 max-w-xs">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl lg:text-2xl text-white mb-4" aria-label="Vionsys Global Home">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <svg className="h-8 w-8 text-accent" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                  <rect width="32" height="32" rx="8" className="fill-primary" />
                  <path d="M16 8L22 16L16 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10 16H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
              </span>
              <span>Vionsys<span className="text-accent">Global</span></span>
            </Link>
            <p className="text-primary-light text-sm leading-relaxed mb-6">
              Empowering businesses worldwide with scalable technology solutions. Digital transformation, custom software, cloud, and AI innovations.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary-light/80 hover:bg-accent hover:text-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <nav aria-label="Company links">
            <h3 className="font-display font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-light text-sm hover:text-accent transition-colors duration-200 link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Links */}
          <nav aria-label="Services links">
            <h3 className="font-display font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-light text-sm hover:text-accent transition-colors duration-200 link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Industries Links */}
          <nav aria-label="Industries links">
            <h3 className="font-display font-semibold text-white mb-4">Industries</h3>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-light text-sm hover:text-accent transition-colors duration-200 link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources Links */}
          <nav aria-label="Resources links">
            <h3 className="font-display font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-light text-sm hover:text-accent transition-colors duration-200 link-underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-light mb-8" aria-hidden="true" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Copyright */}
          <p className="text-primary-light text-sm">
            © {currentYear} Vionsys Global. All rights reserved.
          </p>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6">
            <Link href="/privacy" className="text-primary-light text-sm hover:text-accent transition-colors link-underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-primary-light text-sm hover:text-accent transition-colors link-underline">
              Terms of Service
            </Link>
            <Link href="/cookies" className="text-primary-light text-sm hover:text-accent transition-colors link-underline">
              Cookie Policy
            </Link>
            <Link href="/accessibility" className="text-primary-light text-sm hover:text-accent transition-colors link-underline">
              Accessibility
            </Link>
          </div>

          {/* Made with love */}
          <p className="text-primary-light/60 text-sm text-center md:text-right">
            Crafted with precision by the Vionsys team
          </p>
        </div>
      </div>
    </footer>
  );
}