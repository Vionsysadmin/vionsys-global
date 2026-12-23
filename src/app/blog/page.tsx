import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/layout/Section";
import { CTA } from "@/components/sections/CTA";
import { BlogCard } from "@/components/blog/BlogCard";
import { FeaturedBlog } from "@/components/blog/FeaturedBlog";
import { BlogFilters } from "@/components/blog/BlogFilters";
import { BlogPagination } from "@/components/blog/BlogPagination";
import {
  BlogEmptyState,
  BlogErrorState,
  BlogListingSkeleton,
} from "@/components/blog/BlogStates";
import {
  fetchBlogs,
  getBlogCategoryFilterOptions,
  getSiteBaseUrl,
  type CmsBlogListResult,
} from "@/lib/blogApi";

const siteUrl = getSiteBaseUrl();

export const metadata: Metadata = {
  title: "Blog — Insights, Ideas & Innovation",
  description:
    "Insights, ideas, and innovation from Vionsys Global on AI automation, digital transformation, software architecture, and brand growth.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/blog`,
    title: "Insights, Ideas & Innovation | Vionsys Global Blog",
    description:
      "Explore articles and perspectives on enterprise AI, software scalability, digital strategy, and brand innovation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Insights, Ideas & Innovation | Vionsys Global Blog",
    description:
      "Explore articles and perspectives on enterprise AI, software scalability, digital strategy, and brand innovation.",
  },
};

interface BlogPageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    categoryId?: string;
  }>;
}

async function BlogListingContent({
  searchParamsPromise,
}: {
  searchParamsPromise: BlogPageProps["searchParams"];
}) {
  const rawParams = await searchParamsPromise;
  const parsedPage = Number.parseInt(rawParams.page || "1", 10);
  const parsedLimit = Number.parseInt(rawParams.limit || "9", 10);

  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const limit =
    Number.isFinite(parsedLimit) && parsedLimit > 0 && parsedLimit <= 50
      ? parsedLimit
      : 9;
  const activeCategoryId = rawParams.categoryId?.trim() || undefined;

  let result: CmsBlogListResult | null = null;
  let errorMessage: string | null = null;

  try {
    result = await fetchBlogs({
      page,
      limit,
      categoryId: activeCategoryId,
    });
  } catch (err) {
    errorMessage =
      err instanceof Error
        ? err.message
        : "Unable to load blog articles right now.";
  }

  if (errorMessage || !result) {
    return <BlogErrorState message={errorMessage || undefined} />;
  }

  const { blogs, meta } = result;
  const categories = getBlogCategoryFilterOptions(blogs);

  if (blogs.length === 0) {
    return (
      <>
        <BlogFilters
          categories={categories}
          activeCategoryId={activeCategoryId}
          limit={limit}
        />
        <BlogEmptyState hasFilter={Boolean(activeCategoryId)} />
      </>
    );
  }

  const showFeatured = meta.page === 1 && !activeCategoryId;
  const featuredBlog = showFeatured
    ? blogs.find((item) => item.isFeatured) ?? blogs[0]
    : null;
  const gridBlogs = featuredBlog
    ? blogs.filter((item) => item.id !== featuredBlog.id)
    : blogs;

  return (
    <>
      <BlogFilters
        categories={categories}
        activeCategoryId={activeCategoryId}
        limit={limit}
      />

      {featuredBlog && <FeaturedBlog blog={featuredBlog} />}

      {gridBlogs.length > 0 && (
        <div>
          <div className="mb-8 flex items-center justify-between gap-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
              {showFeatured ? "All Blogs" : `Articles — Page ${meta.page}`}
            </h2>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
              {meta.total} {meta.total === 1 ? "Post" : "Posts"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {gridBlogs.map((blog, index) => (
              <BlogCard key={blog.id} blog={blog} index={index} />
            ))}
          </div>
        </div>
      )}

      <BlogPagination meta={meta} activeCategoryId={activeCategoryId} />
    </>
  );
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background">
        {/* 1. Blog Hero Section */}
        <Section
          id="blog-hero"
          showBackground={true}
          backgroundIntensity={0.65}
          showGrid={true}
          showOrbs={true}
          showParticles={false}
          padding="none"
          className="pt-28 pb-12 sm:pt-36 sm:pb-16"
        >
          <div className="mx-auto max-w-3xl text-center space-y-5">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-accent">
              <span
                className="h-2 w-2 rounded-full bg-[#f3472e] animate-pulse"
                aria-hidden="true"
              />
              <span>Vionsys Knowledge Hub</span>
            </div>

            <h1 className="animate-fade-up delay-1 ny7-h1 !text-4xl sm:!text-5xl lg:!text-[58px]">
              The Thinking Behind Digital{" "}
              <span className="text-gradient">Progress</span>
            </h1>

            <p className="animate-fade-up delay-2 ny7-body text-sm sm:text-base max-w-2xl mx-auto">
              Whether you&apos;re starting with a new website, rethinking your SEO strategy or giving your brand a new direction, Vionsys brings the experience and attention your business deserves.
            </p>
          </div>
        </Section>

        {/* 2 & 3. Dynamic Featured Blog, Grid & Pagination */}
        <Section
          id="blog-listing"
          showBackground={false}
          padding="none"
          className="pb-20 sm:pb-24"
        >
          <div className="mx-auto max-w-7xl">
            <Suspense fallback={<BlogListingSkeleton />}>
              <BlogListingContent searchParamsPromise={searchParams} />
            </Suspense>
          </div>
        </Section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
