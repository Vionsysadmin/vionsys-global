"use client";

interface CertificationBadge {
  id: "iso9001" | "iso27001" | "sap" | "aicpa-soc" | "checkpoint";
  label: string;
}

const CERTIFICATIONS: CertificationBadge[] = [
  { id: "iso9001", label: "ISO 9001:2015 Certified" },
  { id: "iso27001", label: "ISO/IEC 27001 Certified" },
  { id: "sap", label: "SAP Partner" },
  { id: "aicpa-soc", label: "AICPA SOC" },
  { id: "checkpoint", label: "Check Point Partner" },
];

function CertificationMedallion({ id }: { id: CertificationBadge["id"] }) {
  switch (id) {
    case "iso9001":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          {/* Wireframe Globe */}
          <g fill="none" stroke="#005A9C" strokeWidth="1.2">
            <circle cx="32" cy="27" r="16" />
            <ellipse cx="32" cy="27" rx="9" ry="16" />
            <line x1="32" y1="11" x2="32" y2="43" />
            <path d="M17.5 21h29" />
            <path d="M17.5 33h29" />
          </g>
          {/* Equator White Cutout for ISO Wordmark */}
          <rect x="13" y="21.5" width="38" height="11" fill="#ffffff" />
          <text
            x="32"
            y="30.5"
            textAnchor="middle"
            fill="#005A9C"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "0.06em",
            }}
          >
            ISO
          </text>
          <text
            x="32"
            y="53"
            textAnchor="middle"
            fill="#005A9C"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "8.2px",
              fontWeight: 800,
              letterSpacing: "0.03em",
            }}
          >
            9001:2015
          </text>
        </svg>
      );

    case "iso27001":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <path id="iso27001TopArc" d="M 11,32 A 21,21 0 1,1 53,32" />
          </defs>
          <text
            fill="#005A9C"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "4.1px",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            <textPath href="#iso27001TopArc" startOffset="50%" textAnchor="middle">
              INTERNATIONAL ORGANIZATION
            </textPath>
          </text>
          <g fill="none" stroke="#005A9C" strokeWidth="1.2">
            <circle cx="32" cy="31" r="14.5" />
            <ellipse cx="32" cy="31" rx="8" ry="14.5" />
            <line x1="32" y1="16.5" x2="32" y2="45.5" />
            <path d="M18.5 25.5h27" />
            <path d="M18.5 36.5h27" />
          </g>
          <rect x="14" y="25.8" width="36" height="10.4" fill="#ffffff" />
          <text
            x="32"
            y="34.2"
            textAnchor="middle"
            fill="#005A9C"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "10.5px",
              fontWeight: 900,
              letterSpacing: "0.05em",
            }}
          >
            ISO
          </text>
          <text
            x="32"
            y="54"
            textAnchor="middle"
            fill="#005A9C"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "7.8px",
              fontWeight: 800,
              letterSpacing: "0.04em",
            }}
          >
            27001
          </text>
        </svg>
      );

    case "sap":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="sapRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#18A8F8" />
              <stop offset="100%" stopColor="#0066B2" />
            </linearGradient>
          </defs>
          <polygon points="8,18 56,18 42,38 8,38" fill="url(#sapRibbonGrad)" />
          <text
            x="25.5"
            y="32.5"
            textAnchor="middle"
            fill="#ffffff"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "13px",
              fontWeight: 900,
              fontStyle: "italic",
              letterSpacing: "0.02em",
            }}
          >
            SAP
          </text>
          <rect x="14" y="40" width="38" height="11" rx="2" fill="#009DE0" />
          <text
            x="33"
            y="48"
            textAnchor="middle"
            fill="#ffffff"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "7.8px",
              fontWeight: 700,
              letterSpacing: "0.03em",
            }}
          >
            Partner
          </text>
        </svg>
      );

    case "aicpa-soc":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="aicpaSocGrad" x1="15%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="26" fill="url(#aicpaSocGrad)" />
          <path
            d="M15 24A19 19 0 0 1 39 14"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <path
            d="M25 50A19 19 0 0 0 49 40"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <text
            x="32"
            y="29.5"
            textAnchor="middle"
            fill="#ffffff"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "8.8px",
              fontWeight: 700,
              letterSpacing: "0.08em",
            }}
          >
            AICPA
          </text>
          <text
            x="32"
            y="40.5"
            textAnchor="middle"
            fill="#ffffff"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "10.5px",
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            SOC
          </text>
          <text
            x="32"
            y="47"
            textAnchor="middle"
            fill="#E0F2FE"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "3.4px",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            aicpa.org/soc4so
          </text>
        </svg>
      );

    case "checkpoint":
      return (
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          {/* Check Point Magenta Emblem */}
          <path
            d="M31.5 14c-4.2 0-7.5 3.3-7.5 7.5 0 4.1 3.3 7.5 7.5 7.5 3.8 0 6.9-2.8 7.4-6.4-.8-.3-1.7-.1-2.3.5-1.1 1-2.5 1.7-4 1.7a4.6 4.6 0 0 1-4.6-4.6c0-1.6.7-3 1.8-4 .7-.6.8-1.5.5-2.2-.9-.1-1.9 0-2.8 0Z"
            fill="#EE1F65"
            transform="translate(-1.5 1)"
          />
          <circle cx="32.2" cy="21.5" r="5.6" fill="#EE1F65" />
          <path
            d="M30 21.8l1.6 1.6 3.2-3.2"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="39.5" cy="15.8" r="2.1" fill="#18181B" />
          <text
            x="32"
            y="41.5"
            textAnchor="middle"
            fill="#18181B"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "7.2px",
              fontWeight: 800,
              letterSpacing: "0.06em",
            }}
          >
            CHECK POINT
          </text>
          <text
            x="32"
            y="47.5"
            textAnchor="middle"
            fill="#71717A"
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: "3.5px",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            SOFTWARE TECHNOLOGIES
          </text>
        </svg>
      );
  }
}

/**
 * Renders Vionsys Global's verified certifications and technology partner medallions in the footer.
 */
export function FooterCertifications() {
  return (
    <div className="flex  sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-subtle dark:text-zinc-400 shrink-0">
        Certifications &amp; Partnerships
      </h4>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            title={cert.label}
            aria-label={cert.label}
            className="group relative flex h-[70px] w-[70px] sm:h-[76px] sm:w-[76px] shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-muted/85 dark:border-white/10 dark:bg-[#1a1a18] p-2 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_12px_30px_rgba(243,71,46,0.16)] dark:hover:shadow-[0_12px_30px_rgba(239,130,41,0.16)]"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-white p-1 ring-1 ring-black/5 overflow-hidden transition-transform duration-300 group-hover:scale-105">
              <CertificationMedallion id={cert.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
