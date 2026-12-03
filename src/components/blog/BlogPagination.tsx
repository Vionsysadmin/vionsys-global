import Link from "next/link";
import type { CmsPaginationMeta } from "@/lib/blogApi";
import { cn } from "@/lib/utils";

interface BlogPaginationProps {
  meta: CmsPaginationMeta;
  activeCategoryId?: string;
}

export function BlogPagination({
  meta,
  activeCategoryId,
}: BlogPaginationProps) {
  const { page, limit, total, totalPages } = meta;

  if (total === 0) {
    return null;
  }

  const buildPageHref = (targetPage: number) => {
    const params = new URLSearchParams();
    params.set("page", String(targetPage));
    params.set("limit", String(limit));
    if (activeCategoryId) {
      params.set("categoryId", activeCategoryId);
    }
    return `/blog?${params.toString()}`;
  };

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border-faint pt-8">
      <p className="text-xs sm:text-sm text-muted">
        Page <span className="font-semibold text-foreground">{page}</span> of{" "}
        <span className="font-semibold text-foreground">{totalPages}</span>{" "}
        &bull;{" "}
        <span className="font-semibold text-foreground">{total}</span> published{" "}
        {total === 1 ? "article" : "articles"}
      </p>

      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {page > 1 ? (
            <Link
              href={buildPageHref(page - 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <span>&larr; Prev</span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-faint bg-surface-muted/50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted/50 cursor-not-allowed"
            >
              &larr; Prev
            </span>
          )}

          {pages.map((p) => {
            const isCurrent = p === page;
            return (
              <Link
                key={p}
                href={buildPageHref(p)}
                aria-current={isCurrent ? "page" : undefined}
                aria-label={`Page ${p}`}
                className={cn(
                  "inline-flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-all duration-200",
                  isCurrent
                    ? "bg-gradient-to-r from-[#f3472e] to-[#ef8229] text-white shadow-[0_6px_18px_rgba(243,71,46,0.35)]"
                    : "border border-border bg-surface text-muted hover:border-accent/60 hover:text-foreground"
                )}
              >
                {p}
              </Link>
            );
          })}

          {page < totalPages ? (
            <Link
              href={buildPageHref(page + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-accent/60 hover:text-accent"
            >
              <span>Next &rarr;</span>
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-faint bg-surface-muted/50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-muted/50 cursor-not-allowed"
            >
              Next &rarr;
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
