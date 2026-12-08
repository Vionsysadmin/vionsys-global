import Image from "next/image";
import Link from "next/link";
import { RevealBlock } from "@/components/ui/RevealBlock";
import {
  formatBlogDate,
  getBlogAuthorName,
  getBlogCategoryLabel,
  getBlogDateIso,
  getBlogReadTime,
  getBlogSummary,
  type CmsBlogPost,
} from "@/lib/blogApi";

interface BlogCardProps {
  blog: CmsBlogPost;
  index?: number;
}

export function BlogCard({ blog, index = 0 }: BlogCardProps) {
  const category = getBlogCategoryLabel(blog);
  const dateIso = getBlogDateIso(blog);
  const formattedDate = formatBlogDate(dateIso);
  const readTime = getBlogReadTime(blog);
  const summary = getBlogSummary(blog, 165);
  const authorName = getBlogAuthorName(blog);

  return (
    <RevealBlock delayMs={(index % 6) * 70} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1.5 hover:border-[#f3472e]/50 hover:shadow-[0_14px_40px_rgba(243,71,46,0.18)] dark:hover:shadow-[0_14px_40px_rgba(243,71,46,0.16)]">
        {/* Image Container */}
        <Link
          href={`/blog/${blog.slug}`}
          className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted block"
          aria-label={`Read ${blog.title}`}
        >
          {blog.featuredImage ? (
            <Image
              src={blog.featuredImage}
              alt={blog.featuredImageAlt || blog.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f3472e]/15 via-[#ef8229]/12 to-[#224fa3]/20"
            >
              <svg
                className="h-10 w-10 text-muted/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"
          />

          {category && (
            <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-[#ef8229]/40 bg-[#f3472e]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
              {category}
            </span>
          )}
        </Link>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            {(formattedDate || readTime) && (
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-muted">
                {formattedDate && dateIso && (
                  <time dateTime={dateIso}>{formattedDate}</time>
                )}
                {formattedDate && readTime && (
                  <span aria-hidden="true">&bull;</span>
                )}
                {readTime && <span>{readTime}</span>}
              </div>
            )}

            <h3 className="font-display font-bold text-xl leading-snug text-foreground transition-colors group-hover:text-accent line-clamp-2">
              <Link href={`/blog/${blog.slug}`} className="focus-visible:outline-none">
                {blog.title}
              </Link>
            </h3>

            {summary && (
              <p className="mt-3 text-sm leading-relaxed text-foreground-body line-clamp-3">
                {summary}
              </p>
            )}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-border-faint pt-4">
            {authorName ? (
              <span className="truncate text-xs font-semibold text-muted">
                By <span className="text-foreground">{authorName}</span>
              </span>
            ) : (
              <span />
            )}

            <Link
              href={`/blog/${blog.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent transition-colors hover:text-[#f3472e]"
            >
              <span>Read More</span>
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </article>
    </RevealBlock>
  );
}
