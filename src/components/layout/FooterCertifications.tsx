"use client";

interface CertificationItem {
  id: "iso9001" | "iso27001" | "soc2" | "aws" | "microsoft" | "sap";
  name: string;
  subtitle: string;
  tier: string;
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "iso9001",
    name: "ISO 9001:2015",
    subtitle: "Quality Management",
    tier: "Certified",
  },
  {
    id: "iso27001",
    name: "ISO/IEC 27001",
    subtitle: "Information Security",
    tier: "Certified",
  },
  {
    id: "soc2",
    name: "SOC 2 Type II",
    subtitle: "Security & Privacy",
    tier: "Audited",
  },
  {
    id: "aws",
    name: "AWS Partner",
    subtitle: "Cloud Solutions",
    tier: "Partner",
  },
  {
    id: "microsoft",
    name: "Microsoft",
    subtitle: "Cloud & Security",
    tier: "Partner",
  },
  {
    id: "sap",
    name: "SAP Partner",
    subtitle: "Enterprise ERP",
    tier: "Partner",
  },
];

function CertPartnerBadgeLogo({ id }: { id: CertificationItem["id"] }) {
  switch (id) {
    case "iso9001":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="13.5" fill="none" stroke="#ef8229" strokeWidth="1.5" strokeDasharray="3 2" />
          <text
            x="20"
            y="18.5"
            textAnchor="middle"
            className="fill-foreground font-display font-extrabold"
            style={{ fontSize: "8.5px", letterSpacing: "0.06em" }}
          >
            ISO
          </text>
          <text
            x="20"
            y="26.5"
            textAnchor="middle"
            fill="#ef8229"
            className="font-display font-bold"
            style={{ fontSize: "6.5px" }}
          >
            9001
          </text>
        </svg>
      );

    case "iso27001":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
          <path
            d="M20 4 33 9.2v9.6c0 8.2-5.5 14.9-13 17.2C12.5 33.7 7 27 7 18.8V9.2L20 4Z"
            fill="rgba(34, 79, 163, 0.14)"
            stroke="#224fa3"
            strokeWidth="1.6"
          />
          <path
            d="M15.2 20.3 18.4 23.5 25 16.5"
            fill="none"
            stroke="#ef8229"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "soc2":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
          <circle cx="20" cy="20" r="16.5" fill="rgba(243, 71, 46, 0.1)" stroke="#f3472e" strokeWidth="1.5" />
          <text
            x="20"
            y="18"
            textAnchor="middle"
            className="fill-foreground font-display font-extrabold"
            style={{ fontSize: "7.8px", letterSpacing: "0.04em" }}
          >
            SOC 2
          </text>
          <text
            x="20"
            y="26.5"
            textAnchor="middle"
            fill="#f3472e"
            className="font-display font-bold"
            style={{ fontSize: "5.8px", letterSpacing: "0.06em" }}
          >
            TYPE II
          </text>
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 44 40" className="h-9 w-10 shrink-0" aria-hidden="true">
          <text
            x="22"
            y="20"
            textAnchor="middle"
            className="fill-foreground font-display font-extrabold"
            style={{ fontSize: "13px", letterSpacing: "-0.02em" }}
          >
            aws
          </text>
          <path
            d="M8.5 25.5c7.5 4.8 18.5 4.8 25.5 0.4"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M31 23.8 35.5 25.4 33.4 29.5"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "microsoft":
      return (
        <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
          <rect x="7" y="7" width="12" height="12" rx="1.5" fill="#F25022" />
          <rect x="21" y="7" width="12" height="12" rx="1.5" fill="#7FBA00" />
          <rect x="7" y="21" width="12" height="12" rx="1.5" fill="#00A4EF" />
          <rect x="21" y="21" width="12" height="12" rx="1.5" fill="#FFB900" />
        </svg>
      );

    case "sap":
      return (
        <svg viewBox="0 0 48 40" className="h-9 w-11 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="sapPartnerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0FAAFF" />
              <stop offset="100%" stopColor="#005EB8" />
            </linearGradient>
          </defs>
          <polygon points="4,9 44,9 32,31 4,31" fill="url(#sapPartnerGrad)" rx="2" />
          <text
            x="19"
            y="24.5"
            textAnchor="middle"
            fill="#ffffff"
            className="font-display font-black italic"
            style={{ fontSize: "12.5px", letterSpacing: "0.02em" }}
          >
            SAP
          </text>
        </svg>
      );
  }
}

/**
 * Renders Vionsys Global's verified certifications and technology partner badges in the footer.
 */
export function FooterCertifications() {
  return (
    <div className="pt-6 border-t border-border-subtle/80 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-foreground">
          Certifications &amp; Partnerships
        </h4>
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-subtle">
          Enterprise Verified Standards
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="group flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface-muted/75 px-3.5 py-3 transition-all duration-300 hover:border-accent/45 hover:bg-surface-hover hover:-translate-y-0.5 shadow-xs dark:shadow-none"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface border border-border/80 p-1.5">
              <CertPartnerBadgeLogo id={cert.id} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-xs font-bold uppercase tracking-wider text-foreground group-hover:text-accent transition-colors">
                  {cert.name}
                </span>
              </div>
              <div className="truncate text-[11px] text-muted mt-0.5">
                {cert.subtitle}
              </div>
              <div className="text-[9px] font-bold uppercase tracking-[0.14em] text-accent/90 mt-0.5">
                {cert.tier}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
