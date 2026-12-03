import Link from "next/link";
import type { BlogCategoryOption } from "@/lib/blogApi";
import { cn } from "@/lib/utils";

interface BlogFiltersProps {
  categories: BlogCategoryOption[];
  activeCategoryId?: string;
  limit: number;
}

export function BlogFilters({
  categories,
  activeCategoryId,
  limit,
}: BlogFiltersProps) {
  if (categories.length === 0) {
    return null;
  }

  const buildHref = (categoryId?: string) => {
    const params = new URLSearchParams();
    params.set("page", "1");
    params.set("limit", String(limit));
    if (categoryId) {
      params.set("categoryId", categoryId);
    }
    return `/blog?${params.toString()}`;
  };

  return (
    <div
      className="mb-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
      role="navigation"
      aria-label="Filter articles by category"
    >
      <Link
        href={buildHref()}
        aria-current={!activeCategoryId ? "page" : undefined}
        className={cn(
          "rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300",
          !activeCategoryId
            ? "bg-gradient-to-r from-[#f3472e] to-[#ef8229] text-white shadow-[0_6px_20px_rgba(243,71,46,0.3)]"
            : "border border-border bg-surface text-muted hover:border-accent/60 hover:text-foreground"
        )}
      >
        All
      </Link>

      {categories.map((cat) => {
        const isActive = activeCategoryId === cat.id;
        return (
          <Link
            key={cat.id}
            href={buildHref(cat.id)}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300",
              isActive
                ? "bg-gradient-to-r from-[#f3472e] to-[#ef8229] text-white shadow-[0_6px_20px_rgba(243,71,46,0.3)]"
                : "border border-border bg-surface text-muted hover:border-accent/60 hover:text-foreground"
            )}
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
}
