import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { RevealBlock } from "@/components/ui/RevealBlock";
import { BlogCard } from "@/components/blog/BlogCard";
import {
  formatBlogDate,
  getBlogAuthorName,
  getBlogCategoryLabel,
  getBlogDateIso,
  getBlogReadTime,
  sanitizeBlogHtml,
  type CmsBlogPost,
} from "@/lib/blogApi";

interface BlogDetailProps {
  blog: CmsBlogPost;
  relatedBlogs?: CmsBlogPost[];
}

export function BlogDetail({ blog, relatedBlogs = [] }: BlogDetailProps) {
  const category = getBlogCategoryLabel(blog);
  const publishedIso = getBlogDateIso(blog);
  const formattedPublished = formatBlogDate(publishedIso);
  const formattedUpdated =
    blog.updatedAt && blog.updatedAt !== publishedIso
      ? formatBlogDate(blog.updatedAt)
      : null;
  const readTime = getBlogReadTime(blog);
  const authorName = getBlogAuthorName(blog);
  const authorRole = blog.author?.role?.trim() || null;

  const leadText =
    blog.excerpt?.trim() || blog.seo?.description?.trim() || null;
  const cleanHtml = blog.contentHtml ? sanitizeBlogHtml(blog.contentHtml) : "";

  const keyTakeaways = (blog.aeoGeo?.keyTakeaways || []).filter((t) =>
    Boolean(t && t.trim())
  );
  const peopleAlsoAsk = (blog.aeoGeo?.peopleAlsoAsk || []).filter((item) => {
    if (typeof item === "string") return Boolean(item.trim());
    return Boolean(item?.question?.trim());
  });
  const semanticSummary = blog.aeoGeo?.semanticSummary?.trim() || null;
  const tags = (blog.tags || []).filter((t) => Boolean(t && t.trim()));

  return (
    <>
      <Section
        id="blog-article"
        showBackground={true}
        backgroundIntensity={0.45}
        showGrid={true}
        showOrbs={true}
        showParticles={false}
        padding="none"
        className="pt-28 pb-16 sm:pt-36 sm:pb-24"
      >
        <article className="mx-auto max-w-4xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="animate-fade-up mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-accent transition-colors">
              Blog
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate max-w-[260px] sm:max-w-md text-accent">
              {blog.title}
            </span>
          </nav>

          {/* Article Header */}
          <header className="space-y-6">
            <div className="animate-fade-up delay-1 flex flex-wrap items-center gap-3">
              {category && (
                <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
                  {category}
                </span>
              )}

              {formattedPublished && publishedIso && (
                <time
                  dateTime={publishedIso}
                  className="text-xs font-medium text-muted"
                >
                  Published {formattedPublished}
                </time>
              )}

              {formattedUpdated && formattedUpdated !== formattedPublished && (
                <span className="text-xs font-medium text-muted">
                  &bull; Updated {formattedUpdated}
                </span>
              )}

              {readTime && (
                <span className="text-xs font-medium text-muted">
                  &bull; {readTime}
                </span>
              )}
            </div>

            <h1 className="animate-fade-up delay-2 font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-[1.12] tracking-tight text-foreground">
              {blog.title}
            </h1>

            {leadText && (
              <p className="animate-fade-up delay-3 text-base sm:text-lg leading-relaxed text-foreground-body">
                {leadText}
              </p>
            )}

            {(authorName || blog.aeoGeo?.reviewedBy) && (
              <div className="animate-fade-up delay-4 flex flex-wrap items-center justify-between gap-4 border-y border-border-faint py-4">
                {authorName && (
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#f3472e] to-[#ef8229] text-xs font-bold uppercase text-white"
                    >
                      {authorName
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {authorName}
                      </div>
                      {authorRole && (
                        <div className="text-xs capitalize text-muted">
                          {authorRole}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {blog.aeoGeo?.reviewedBy && (
                  <span className="text-xs text-muted">
                    Reviewed by{" "}
                    <span className="font-medium text-foreground">
                      {blog.aeoGeo.reviewedBy}
                    </span>
                  </span>
                )}
              </div>
            )}
          </header>

          {/* Featured Media */}
          {blog.featuredImage && (
            <RevealBlock className="my-10" immediate={true}>
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-xl dark:shadow-none">
                <Image
                  src={blog.featuredImage}
                  alt={blog.featuredImageAlt || blog.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover object-center"
                />
              </div>
            </RevealBlock>
          )}

          {/* Optional Key Takeaways / Semantic Summary (only when provided by CMS) */}
          {(keyTakeaways.length > 0 || semanticSummary) && (
            <RevealBlock className="mb-10" delayMs={60}>
              <div className="rounded-2xl border border-accent/30 bg-accent/[0.06] p-6 sm:p-7 space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
                  Key Takeaways
                </div>
                {semanticSummary && (
                  <p className="text-sm sm:text-base text-foreground-body leading-relaxed">
                    {semanticSummary}
                  </p>
                )}
                {keyTakeaways.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground-body">
                    {keyTakeaways.map((takeaway) => (
                      <li key={takeaway}>{takeaway}</li>
                    ))}
                  </ul>
                )}
              </div>
            </RevealBlock>
          )}

          {/* Rich Article Body */}
          <RevealBlock delayMs={80}>
            {cleanHtml ? (
              <div
                className="blog-prose"
                dangerouslySetInnerHTML={{ __html: cleanHtml }}
              />
            ) : blog.contentText ? (
              <div className="blog-prose space-y-5">
                {blog.contentText
                  .split(/\n{2,}/)
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </div>
            ) : null}
          </RevealBlock>

          {/* Optional People Also Ask (only if populated by CMS) */}
          {peopleAlsoAsk.length > 0 && (
            <RevealBlock className="mt-12" delayMs={60}>
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-4">
                <h2 className="font-display font-bold text-2xl text-foreground">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {peopleAlsoAsk.map((qa, idx) =>
                    typeof qa === "string" ? (
                      <p key={idx} className="text-sm text-foreground-body">
                        {qa}
                      </p>
                    ) : (
                      <div
                        key={qa.question || idx}
                        className="border-t border-border-faint pt-4 first:border-t-0 first:pt-0"
                      >
                        <h3 className="font-semibold text-base text-foreground">
                          {qa.question}
                        </h3>
                        {qa.answer && (
                          <p className="mt-1.5 text-sm text-foreground-body leading-relaxed">
                            {qa.answer}
                          </p>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>
            </RevealBlock>
          )}

          {/* Tags Strip */}
          {tags.length > 0 && (
            <RevealBlock
              className="mt-10 flex flex-wrap items-center gap-2 border-t border-border-faint pt-6"
              delayMs={40}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-muted mr-1">
                Tags:
              </span>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-foreground-body"
                >
                  #{tag}
                </span>
              ))}
            </RevealBlock>
          )}

          {/* Bottom Article Actions */}
          <RevealBlock
            className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-7"
            delayMs={60}
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:text-accent"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to All Articles</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f3472e] to-[#ef8229] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(243,71,46,0.3)] transition-all hover:brightness-110"
            >
              <span>Discuss a Project</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </RevealBlock>
        </article>
      </Section>

      {/* Related Articles */}
      {relatedBlogs.length > 0 && (
        <Section
          id="related-articles"
          showBackground={false}
          padding="lg"
        >
          <div className="mx-auto max-w-7xl">
            <RevealBlock className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="ny7-tag">
                  <span>CONTINUE READING</span>
                </div>
                <h2 className="ny7-h2 !text-2xl sm:!text-3xl">
                  More Insights from Vionsys
                </h2>
              </div>

              <Link
                href="/blog"
                className="text-xs font-bold uppercase tracking-[0.18em] text-accent hover:underline"
              >
                Explore All Blogs &rarr;
              </Link>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {relatedBlogs.map((item, idx) => (
                <BlogCard key={item.id} blog={item} index={idx} />
              ))}
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
