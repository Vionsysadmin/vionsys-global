import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Insights",
  description: "Latest insights, articles, and thought leadership from Vionsys Global on digital transformation, AI, cloud computing, and technology trends.",
};

const articles = [
  {
    id: 1,
    title: "The Future of Digital Transformation in 2025",
    excerpt: "Exploring the key trends shaping digital transformation strategies for the coming year, from AI integration to sustainable technology practices.",
    category: "Digital Transformation",
    author: "Sarah Chen",
    date: "2025-01-15",
    readTime: "8 min read",
    image: "/images/insights/digital-transformation-2025.jpg",
  },
  {
    id: 2,
    title: "Building Scalable AI Systems: Lessons from Production",
    excerpt: "Real-world insights on deploying machine learning models at scale, covering MLOps, monitoring, and continuous improvement strategies.",
    category: "AI & Machine Learning",
    author: "Emma Thompson",
    date: "2025-01-10",
    readTime: "12 min read",
    image: "/images/insights/scalable-ai-systems.jpg",
  },
  {
    id: 3,
    title: "Cloud Cost Optimization: A Practical Framework",
    excerpt: "A comprehensive guide to reducing cloud spend without sacrificing performance, featuring battle-tested strategies from our cloud architects.",
    category: "Cloud Solutions",
    author: "James Wilson",
    date: "2025-01-05",
    readTime: "10 min read",
    image: "/images/insights/cloud-cost-optimization.jpg",
  },
  {
    id: 4,
    title: "Modernizing Legacy Systems: The Strangler Fig Pattern",
    excerpt: "How to incrementally replace legacy applications without the risk of big-bang rewrites, using proven architectural patterns.",
    category: "Custom Software",
    author: "Marcus Johnson",
    date: "2024-12-28",
    readTime: "7 min read",
    image: "/images/insights/legacy-modernization.jpg",
  },
  {
    id: 5,
    title: "Designing for Accessibility: Beyond Compliance",
    excerpt: "Why inclusive design creates better products for everyone, with practical techniques for building accessible digital experiences.",
    category: "Web Development",
    author: "Priya Sharma",
    date: "2024-12-20",
    readTime: "9 min read",
    image: "/images/insights/accessibility-design.jpg",
  },
  {
    id: 6,
    title: "The State of DevOps 2024: Trends and Predictions",
    excerpt: "Annual analysis of DevOps adoption, tooling trends, and what high-performing teams are doing differently.",
    category: "Digital Transformation",
    author: "David Rodriguez",
    date: "2024-12-15",
    readTime: "11 min read",
    image: "/images/insights/devops-2024.jpg",
  },
];

const categories = ["All", "Digital Transformation", "AI & Machine Learning", "Cloud Solutions", "Custom Software", "Web Development", "Mobile Development"];

export default function InsightsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <div className="gradient-orb orb-1" style={{ top: "0", left: "0" }} />
            <div className="gradient-orb orb-2" style={{ bottom: "0", right: "0" }} />
            <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          </div>

          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
                <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                Thought Leadership
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary mb-6">
                Insights &
                <br />
                <span className="text-gradient">Perspectives</span>
              </h1>
              <p className="text-lg text-muted leading-relaxed">
                Deep dives into technology trends, engineering best practices, and strategic insights
                from our team of experts working at the forefront of digital innovation.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Article categories">
              {categories.map((category) => (
                <button
                  key={category}
                  role="tab"
                  aria-selected={category === "All"}
                  className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                    category === "All"
                      ? "bg-accent text-accent-contrast shadow-lg shadow-accent/20"
                      : "bg-surface/90 backdrop-blur-sm border border-border text-muted hover:text-foreground hover:border-accent"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="group bg-surface/90 backdrop-blur-sm border border-border rounded-2xl overflow-hidden card-hover"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent-blue/10" aria-hidden="true" />
                    <div className="absolute inset-0 flex items-center justify-center bg-surface-muted/40">
                      <svg className="h-12 w-12 text-foreground/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                    <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold text-accent-contrast bg-accent backdrop-blur-sm rounded-full">
                      {article.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-muted mb-3">
                      <time dateTime={article.date}>{new Date(article.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="font-display font-semibold text-xl text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {article.title}
                    </h2>

                    <p className="text-muted text-base leading-relaxed mb-4 line-clamp-3">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-accent/10 text-accent flex items-center justify-center text-sm font-bold">
                          {article.author.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="font-medium text-sm text-primary">{article.author}</span>
                      </div>
                      <a href={`/insights/${article.id}`} className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors link-underline">
                        Read more
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More / Newsletter */}
            <div className="mt-16 text-center">
              <Button variant="secondary" size="lg" className="mb-8">
                Load More Articles
              </Button>

              <div className="max-w-md mx-auto p-8 bg-surface/90 backdrop-blur-sm border border-border rounded-2xl">
                <h3 className="font-display font-semibold text-xl text-foreground mb-2">Stay Updated</h3>
                <p className="text-muted text-sm mb-4">Get the latest insights delivered to your inbox.</p>
                <form className="flex gap-2" action="/newsletter" method="POST">
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="flex-1 px-4 py-2.5 bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                  <Button type="submit" size="sm" className="whitespace-nowrap">
                    Subscribe
                  </Button>
                </form>
                <p className="text-xs text-muted/70 mt-3 text-center">No spam. Unsubscribe anytime.</p>
              </div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}