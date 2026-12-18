import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

interface PageLoaderProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

export function PageLoader({
  label = "Preparing your experience",
  fullScreen = true,
  className,
}: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden bg-background text-foreground px-6 select-none",
        fullScreen ? "min-h-screen w-full" : "min-h-[360px] w-full rounded-3xl",
        className
      )}
    >
      {/* Subtle website-matched background grid and ambient brand orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-20" />
        <div
          className="glow-orb-cyan h-72 w-72 sm:h-96 sm:w-96 -top-16 -left-16 opacity-60"
        />
        <div
          className="glow-orb-blue h-72 w-72 sm:h-96 sm:w-96 -bottom-16 -right-16 opacity-60"
        />
      </div>

      {/* Centered Vionsys Branded Orbital Loader */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center">
          {/* Outer rotating orange gradient ring */}
          <svg
            viewBox="0 0 120 120"
            className="animate-vionsys-orbit-cw absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="vionsysLoaderOrangeGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgb(243, 71, 46)" />
                <stop offset="60%" stopColor="rgb(239, 130, 41)" />
                <stop offset="100%" stopColor="rgb(239, 130, 41)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="var(--border)"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="url(#vionsysLoaderOrangeGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="110 230"
            />
          </svg>

          {/* Inner counter-rotating Vionsys blue arc */}
          <svg
            viewBox="0 0 120 120"
            className="animate-vionsys-orbit-ccw absolute inset-2.5 h-[calc(100%-20px)] w-[calc(100%-20px)]"
            aria-hidden="true"
          >
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="rgb(34, 79, 163)"
              strokeWidth="1.8"
              strokeOpacity="0.7"
              strokeLinecap="round"
              strokeDasharray="72 260"
            />
          </svg>

          {/* Brand Emblem Surface */}
          <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-border-subtle bg-surface/90 backdrop-blur-md shadow-[0_0_30px_rgba(239,130,41,0.12)] px-3">
            <BrandLogo
              size="header"
              priority
              className="!h-7 sm:!h-8 w-auto object-contain"
            />
          </div>
        </div>

        {/* Branded Status Copy + Progress Bar */}
        <div className="mt-7 space-y-3">
          <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-accent">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#f3472e] animate-pulse motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>Vionsys Global</span>
          </div>

          <p className="text-xs sm:text-sm font-medium text-muted tracking-wide">
            {label}
          </p>

          {/* Shimmer Progress Track */}
          <div
            aria-hidden="true"
            className="mx-auto h-1 w-44 sm:w-52 overflow-hidden rounded-full bg-surface-muted border border-border-faint"
          >
            <div className="animate-vionsys-progress-slide h-full w-1/2 rounded-full bg-gradient-to-r from-[#f3472e] via-[#ef8229] to-[#224fa3]" />
          </div>
        </div>
      </div>
    </div>
  );
}
