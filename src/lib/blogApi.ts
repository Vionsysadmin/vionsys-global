export interface CmsBlogAuthor {
  id?: string;
  name?: string;
  role?: string;
}

export interface CmsCategoryObject {
  id?: string;
  _id?: string;
  name?: string;
  slug?: string;
}

export interface CmsBlogSeo {
  title?: string | null;
  description?: string | null;
  canonicalUrl?: string | null;
  ogTitle?: string | null;
  ogDescription?: string | null;
  ogImage?: string | null;
  focusKeyword?: string | null;
  secondaryKeywords?: string[] | null;
  index?: boolean;
  follow?: boolean;
  twitterCardType?: string | null;
}

export interface CmsBlogAeoGeo {
  directAnswerPrompt?: string | null;
  snippetCandidate?: string | null;
  peopleAlsoAsk?: Array<{ question?: string; answer?: string } | string> | null;
  semanticSummary?: string | null;
  keyTakeaways?: string[] | null;
  statsSources?: string[] | null;
  authorCredibility?: string | null;
  reviewedBy?: string | null;
  allowAiCrawler?: boolean;
}

export interface CmsBlogSchemaSettings {
  type?: string | null;
  customSchemaJson?: Record<string, unknown> | string | null;
}

export interface CmsBlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  contentHtml?: string | null;
  contentText?: string | null;
  contentJson?: unknown;
  featuredImage?: string | null;
  featuredImageAlt?: string | null;
  categoryId?: string | CmsCategoryObject | null;
  category?: CmsCategoryObject | null;
  tags?: string[] | null;
  isFeatured?: boolean;
  status?: string;
  publishedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  author?: CmsBlogAuthor | null;
  guestAuthor?: string | CmsBlogAuthor | null;
  seo?: CmsBlogSeo | null;
  aeoGeo?: CmsBlogAeoGeo | null;
  schemaSettings?: CmsBlogSchemaSettings | null;
}

export interface CmsPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CmsBlogListResult {
  blogs: CmsBlogPost[];
  meta: CmsPaginationMeta;
}

export interface BlogCategoryOption {
  id: string;
  label: string;
}

export function getCmsBaseUrl(): string {
  const raw =
    process.env.CMS_API_URL ||
    process.env.NEXT_PUBLIC_CMS_API_URL ||
    "https://swapnil-cms-vionsys.vercel.app";
  return raw.replace(/\/+$/, "");
}

export function getSiteBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL || "https://vionsysglobal.com";
  return raw.replace(/\/+$/, "");
}

export async function fetchBlogs(params?: {
  page?: number;
  limit?: number;
  categoryId?: string;
}): Promise<CmsBlogListResult> {
  const page = Math.max(1, Math.floor(params?.page ?? 1));
  const limit = Math.min(50, Math.max(1, Math.floor(params?.limit ?? 9)));

  const url = new URL(`${getCmsBaseUrl()}/api/v1/public/blogs`);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  if (params?.categoryId) {
    url.searchParams.set("categoryId", params.categoryId);
  }

  const response = await fetch(url.toString(), {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Blog list request failed with status ${response.status}`);
  }

  const json = (await response.json()) as {
    success?: boolean;
    message?: string;
    data?: CmsBlogPost[];
    meta?: Partial<CmsPaginationMeta>;
  };

  if (!json.success || !Array.isArray(json.data)) {
    throw new Error(json.message || "Unexpected blog list response format");
  }

  const total = typeof json.meta?.total === "number" ? json.meta.total : json.data.length;
  const resolvedLimit = typeof json.meta?.limit === "number" ? json.meta.limit : limit;
  const totalPages =
    typeof json.meta?.totalPages === "number"
      ? json.meta.totalPages
      : Math.max(1, Math.ceil(total / Math.max(1, resolvedLimit)));
  const resolvedPage = typeof json.meta?.page === "number" ? json.meta.page : page;

  return {
    blogs: json.data,
    meta: {
      page: resolvedPage,
      limit: resolvedLimit,
      total,
      totalPages,
    },
  };
}

export async function fetchBlogBySlug(
  blogSlug: string
): Promise<CmsBlogPost | null> {
  const url = `${getCmsBaseUrl()}/api/v1/public/blogs/${encodeURIComponent(blogSlug)}`;

  const response = await fetch(url, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Blog detail request failed with status ${response.status}`);
  }

  const json = (await response.json()) as {
    success?: boolean;
    message?: string;
    data?: CmsBlogPost | null;
  };

  if (!json.success || !json.data) {
    return null;
  }

  return json.data;
}

/**
 * Extracts a human-readable category label ONLY if the CMS returns a populated
 * category object with a name. Never fabricates names from opaque IDs.
 */
export function getBlogCategoryLabel(blog: CmsBlogPost): string | null {
  if (blog.category && typeof blog.category === "object" && blog.category.name?.trim()) {
    return blog.category.name.trim();
  }
  if (
    blog.categoryId &&
    typeof blog.categoryId === "object" &&
    blog.categoryId.name?.trim()
  ) {
    return blog.categoryId.name.trim();
  }
  return null;
}

export function getBlogCategoryId(blog: CmsBlogPost): string | null {
  if (typeof blog.categoryId === "string" && blog.categoryId.trim()) {
    return blog.categoryId.trim();
  }
  if (blog.categoryId && typeof blog.categoryId === "object") {
    return blog.categoryId.id || blog.categoryId._id || null;
  }
  if (blog.category && typeof blog.category === "object") {
    return blog.category.id || blog.category._id || null;
  }
  return null;
}

/**
 * Extracts category filter options ONLY when populated category names are
 * present in the API response.
 */
export function getBlogCategoryFilterOptions(
  blogs: CmsBlogPost[]
): BlogCategoryOption[] {
  const seen = new Map<string, string>();
  for (const blog of blogs) {
    const label = getBlogCategoryLabel(blog);
    const id = getBlogCategoryId(blog);
    if (label && id && !seen.has(id)) {
      seen.set(id, label);
    }
  }
  return Array.from(seen.entries()).map(([id, label]) => ({ id, label }));
}

export function getBlogSummary(blog: CmsBlogPost, maxLen = 180): string {
  const candidate =
    blog.excerpt?.trim() ||
    blog.seo?.description?.trim() ||
    blog.contentText?.trim() ||
    "";
  if (!candidate) return "";
  if (candidate.length <= maxLen) return candidate;
  return `${candidate.slice(0, maxLen).trimEnd()}...`;
}

export function getBlogAuthorName(blog: CmsBlogPost): string | null {
  if (typeof blog.guestAuthor === "string" && blog.guestAuthor.trim()) {
    return blog.guestAuthor.trim();
  }
  if (
    blog.guestAuthor &&
    typeof blog.guestAuthor === "object" &&
    blog.guestAuthor.name?.trim()
  ) {
    return blog.guestAuthor.name.trim();
  }
  if (blog.author?.name?.trim()) {
    return blog.author.name.trim();
  }
  return null;
}

export function getBlogDateIso(blog: CmsBlogPost): string | null {
  return blog.publishedAt || blog.createdAt || null;
}

export function formatBlogDate(isoDate: string | null): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getBlogReadTime(blog: CmsBlogPost): string | null {
  const text = blog.contentText?.trim();
  if (!text) return null;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  if (wordCount === 0) return null;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

export function sanitizeBlogHtml(rawHtml: string): string {
  if (!rawHtml) return "";
  return rawHtml
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/<(iframe|object|embed|form|input|textarea|button)[\s\S]*?>[\s\S]*?<\/\1>/gi, "")
    .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
}
