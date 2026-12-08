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

interface FeaturedBlogProps {
  blog: CmsBlogPost;
}

export function FeaturedBlog({ blog }: FeaturedBlogProps) {
  const category = getBlogCategoryLabel(blog);
  const dateIso = getBlogDateIso(blog);
  const formattedDate = formatBlogDate(dateIso);
  const readTime = getBlogReadTime(blog);
  const summary = getBlogSummary(blog, 240);
  const authorName = getBlogAuthorName(blog);
  const badgeLabel = blog.isFeatured ? "Featured Article" : "Latest Insight";

  return (
    <RevealBlock className="mb-14 lg:mb-16" delayMs={60}>
      <article className="group relative overflow-hidden rounded-3xl border border-border bg-surface shadow-lg dark:shadow-none transition-all duration-500 hover:border-[#f3472e]/50 hover:shadow-[0_20px_60px_rgba(243,71,46,0.18)] dark:hover:shadow-[0_20px_60px_rgba(243,71,46,0.16)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Featured Image */}
          <Link
            href={`/blog/${blog.slug}`}
            className="relative min-h-[260px] sm:min-h-[340px] lg:col-span-7 overflow-hidden bg-surface-muted block"
            aria-label={`Read featured article: ${blog.title}`}
          >
            {blog.featuredImage ? (
              <Image
                src={blog.featuredImage}
                alt={blog.featuredImageAlt || blog.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#f3472e]/20 via-[#ef8229]/15 to-[#224fa3]/20"
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/15"
            />
          </Link>

          {/* Featured Content */}
          <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#f3472e]/30 bg-[#f3472e]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#f3472e]"
                    aria-hidden="true"
                  />
                  {badgeLabel}
                </span>

                {category && (
                  <span className="inline-flex items-center rounded-full border border-[#ef8229]/30 bg-[#ef8229]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent">
                    {category}
                  </span>
                )}
              </div>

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

              <h2 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-foreground transition-colors group-hover:text-accent">
                <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
              </h2>

              {summary && (
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-foreground-body">
                  {summary}
                </p>
              )}

              {blog.tags && blog.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {blog.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-faint pt-5">
              {authorName ? (
                <div className="text-xs font-medium text-muted">
                  Written by{" "}
                  <span className="font-semibold text-foreground">
                    {authorName}
                  </span>
                </div>
              ) : (
                <span />
              )}

              <Link
                href={`/blog/${blog.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(243,71,46,0.3)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_12px_30px_rgba(239,130,41,0.45)]"
              >
                <span>Read Article</span>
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
        </div>
      </article>
    </RevealBlock>
  );
}
