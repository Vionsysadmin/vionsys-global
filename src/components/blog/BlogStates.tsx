import Link from "next/link";

export function BlogListingSkeleton() {
  return (
    <div className="space-y-12" aria-busy="true" aria-label="Loading blog articles">
      {/* Featured Blog Skeleton */}
      <div className="overflow-hidden rounded-3xl border border-border bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="min-h-[280px] sm:min-h-[340px] lg:col-span-7 bg-surface-muted animate-pulse motion-reduce:animate-none" />
          <div className="lg:col-span-5 p-8 sm:p-10 space-y-5">
            <div className="h-6 w-36 rounded-full bg-surface-muted animate-pulse motion-reduce:animate-none" />
            <div className="h-8 w-full rounded-lg bg-surface-muted animate-pulse motion-reduce:animate-none" />
            <div className="h-8 w-4/5 rounded-lg bg-surface-muted animate-pulse motion-reduce:animate-none" />
            <div className="space-y-2.5 pt-2">
              <div className="h-4 w-full rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
              <div className="h-4 w-5/6 rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="pt-6 flex items-center justify-between">
              <div className="h-4 w-28 rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
              <div className="h-10 w-32 rounded-full bg-surface-muted animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="aspect-[16/10] w-full bg-surface-muted animate-pulse motion-reduce:animate-none" />
            <div className="p-6 space-y-4">
              <div className="h-3.5 w-32 rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
              <div className="h-6 w-full rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
              <div className="h-6 w-3/4 rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
              <div className="space-y-2">
                <div className="h-3.5 w-full rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
                <div className="h-3.5 w-5/6 rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BlogDetailSkeleton() {
  return (
    <div
      className="max-w-4xl mx-auto pt-28 pb-20 px-4 sm:px-6 space-y-8"
      aria-busy="true"
      aria-label="Loading article"
    >
      <div className="h-4 w-48 rounded bg-surface-muted animate-pulse motion-reduce:animate-none" />
      <div className="space-y-4">
        <div className="h-10 w-full rounded-lg bg-surface-muted animate-pulse motion-reduce:animate-none" />
        <div className="h-10 w-4/5 rounded-lg bg-surface-muted animate-pulse motion-reduce:animate-none" />
      </div>
      <div className="aspect-[16/9] w-full rounded-3xl bg-surface-muted animate-pulse motion-reduce:animate-none" />
      <div className="space-y-3 pt-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-4 w-full rounded bg-surface-muted animate-pulse motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}

export function BlogErrorState({ message }: { message?: string }) {
  return (
    <div
      role="alert"
      className="mx-auto max-w-xl rounded-3xl border border-red-500/30 bg-surface p-8 sm:p-10 text-center space-y-5"
    >
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400">
        <svg
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01M4.93 19h14.14c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.2 16c-.77 1.33.19 3 1.73 3z"
          />
        </svg>
      </div>
      <div className="space-y-2">
        <h2 className="font-display font-bold text-2xl text-foreground">
          Unable to Load Articles
        </h2>
        <p className="text-sm text-muted leading-relaxed">
          {message ||
            "We couldn't connect to the content service right now. Please try again shortly."}
        </p>
      </div>
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:brightness-110"
        >
          Retry Loading Blogs
        </Link>
      </div>
    </div>
  );
}

export function BlogEmptyState({ hasFilter }: { hasFilter?: boolean }) {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-border bg-surface p-8 sm:p-10 text-center space-y-5">
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
        <svg
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
          />
        </svg>
      </div>
      <div className="space-y-2">
        <h2 className="font-display font-bold text-2xl text-foreground">
          {hasFilter ? "No Matching Articles" : "No Published Articles Yet"}
        </h2>
        <p className="text-sm text-muted leading-relaxed">
          {hasFilter
            ? "No published articles match the selected filter. Reset filters to view all available insights."
            : "Check back soon for new articles, guides, and insights from our team."}
        </p>
      </div>
      {hasFilter && (
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-all hover:brightness-110"
          >
            View All Articles
          </Link>
        </div>
      )}
    </div>
  );
}
