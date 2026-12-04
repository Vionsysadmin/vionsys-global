import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { BlogDetail } from "@/components/blog/BlogDetail";
import {
  BlogDetailSkeleton,
  BlogErrorState,
} from "@/components/blog/BlogStates";
import {
  fetchBlogBySlug,
  fetchBlogs,
  getBlogAuthorName,
  getBlogDateIso,
  getBlogSummary,
  getSiteBaseUrl,
  type CmsBlogPost,
} from "@/lib/blogApi";

interface BlogSlugPageProps {
  params: Promise<{ blogSlug: string }>;
}

export async function generateMetadata({
  params,
}: BlogSlugPageProps): Promise<Metadata> {
  const { blogSlug } = await params;
  const siteUrl = getSiteBaseUrl();

  let blog: CmsBlogPost | null = null;
  try {
    blog = await fetchBlogBySlug(blogSlug);
  } catch {
    return {
      title: "Blog Article",
    };
  }

  if (!blog) {
    return {
      title: "Article Not Found",
    };
  }

  const title = blog.seo?.title?.trim() || blog.title;
  const description =
    blog.seo?.description?.trim() ||
    blog.excerpt?.trim() ||
    getBlogSummary(blog, 160);
  const canonicalUrl =
    blog.seo?.canonicalUrl?.trim() || `${siteUrl}/blog/${blog.slug}`;
  const ogTitle = blog.seo?.ogTitle?.trim() || title;
  const ogDescription = blog.seo?.ogDescription?.trim() || description;
  const ogImage = blog.seo?.ogImage?.trim() || blog.featuredImage || undefined;
  const authorName = getBlogAuthorName(blog);
  const publishedIso = getBlogDateIso(blog) || undefined;
  const twitterCard =
    blog.seo?.twitterCardType === "summary"
      ? "summary"
      : "summary_large_image";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: blog.seo?.index ?? true,
      follow: blog.seo?.follow ?? true,
    },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: ogTitle,
      description: ogDescription,
      publishedTime: publishedIso,
      modifiedTime: blog.updatedAt || undefined,
      authors: authorName ? [authorName] : undefined,
      images: ogImage
        ? [
            {
              url: ogImage,
              alt: blog.featuredImageAlt || blog.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: twitterCard,
      title: ogTitle,
      description: ogDescription,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

function buildArticleJsonLd(blog: CmsBlogPost, canonicalUrl: string) {
  const customSchema = blog.schemaSettings?.customSchemaJson;
  if (customSchema) {
    if (typeof customSchema === "object") {
      return JSON.stringify(customSchema);
    }
    if (typeof customSchema === "string" && customSchema.trim()) {
      try {
        JSON.parse(customSchema);
        return customSchema;
      } catch {
        // Fall back to structured schema built from real fields below
      }
    }
  }

  const authorName = getBlogAuthorName(blog);
  const keywords = [
    blog.seo?.focusKeyword,
    ...(blog.seo?.secondaryKeywords || []),
    ...(blog.tags || []),
  ].filter((k): k is string => Boolean(k && k.trim()));

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": blog.schemaSettings?.type || "Article",
    headline: blog.seo?.title?.trim() || blog.title,
    description:
      blog.seo?.description?.trim() ||
      blog.excerpt?.trim() ||
      getBlogSummary(blog, 160),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Vionsys Global",
      url: getSiteBaseUrl(),
    },
  };

  if (blog.featuredImage) {
    schema.image = [blog.featuredImage];
  }
  const datePublished = getBlogDateIso(blog);
  if (datePublished) {
    schema.datePublished = datePublished;
  }
  if (blog.updatedAt) {
    schema.dateModified = blog.updatedAt;
  }
  if (authorName) {
    schema.author = {
      "@type": "Person",
      name: authorName,
    };
  }
  if (keywords.length > 0) {
    schema.keywords = keywords.join(", ");
  }

  return JSON.stringify(schema);
}

async function BlogDetailContent({
  paramsPromise,
}: {
  paramsPromise: BlogSlugPageProps["params"];
}) {
  const { blogSlug } = await paramsPromise;
  const siteUrl = getSiteBaseUrl();

  let blog: CmsBlogPost | null = null;
  let fetchError: string | null = null;

  try {
    blog = await fetchBlogBySlug(blogSlug);
  } catch (err) {
    fetchError =
      err instanceof Error
        ? err.message
        : "Unable to load this article right now.";
  }

  if (fetchError) {
    return (
      <div className="pt-32 pb-20 px-4">
        <BlogErrorState message={fetchError} />
      </div>
    );
  }

  if (!blog) {
    notFound();
  }

  let relatedBlogs: CmsBlogPost[] = [];
  try {
    const list = await fetchBlogs({ page: 1, limit: 4 });
    relatedBlogs = list.blogs
      .filter((item) => item.slug !== blog.slug)
      .slice(0, 3);
  } catch {
    relatedBlogs = [];
  }

  const canonicalUrl =
    blog.seo?.canonicalUrl?.trim() || `${siteUrl}/blog/${blog.slug}`;
  const jsonLd = buildArticleJsonLd(blog, canonicalUrl).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <BlogDetail blog={blog} relatedBlogs={relatedBlogs} />
    </>
  );
}

export default function BlogSlugPage({ params }: BlogSlugPageProps) {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background">
        <Suspense fallback={<BlogDetailSkeleton />}>
          <BlogDetailContent paramsPromise={params} />
        </Suspense>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
