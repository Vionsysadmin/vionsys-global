"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  industry: string;
  technologies: string[];
  image: string;
  results: string[];
  href: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "MedConnect Platform",
    description: "Comprehensive telemedicine platform connecting patients with healthcare providers across 15 countries.",
    category: "Digital Transformation",
    industry: "Healthcare",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "WebRTC"],
    image: "/images/projects/medconnect.jpg",
    results: ["40% reduction in wait times", "2M+ consultations", "99.9% uptime"],
    href: "/portfolio/medconnect",
  },
  {
    id: 2,
    title: "FinFlow Banking Suite",
    description: "Next-generation core banking platform with real-time payments, AI-powered fraud detection, and regulatory compliance.",
    category: "Custom Software",
    industry: "FinTech",
    technologies: ["Java", "Spring Boot", "Kafka", "Kubernetes", "Redis"],
    image: "/images/projects/finflow.jpg",
    results: ["99.99% transaction success", "60% faster processing", "Zero security incidents"],
    href: "/portfolio/finflow",
  },
  {
    id: 3,
    title: "ShopSphere E-commerce",
    description: "Headless commerce platform powering 500+ brands with personalized shopping experiences and global scalability.",
    category: "Web Development",
    industry: "E-commerce",
    technologies: ["Next.js", "GraphQL", "Shopify Plus", "Vercel", "Algolia"],
    image: "/images/projects/shopsphere.jpg",
    results: ["35% conversion increase", "50% faster page loads", "Global CDN coverage"],
    href: "/portfolio/shopsphere",
  },
  {
    id: 4,
    title: "EduVerse Learning Platform",
    description: "AI-powered adaptive learning platform serving 1M+ students with personalized curriculum and real-time analytics.",
    category: "AI & Machine Learning",
    industry: "Education",
    technologies: ["Python", "TensorFlow", "React Native", "Firebase", "BigQuery"],
    image: "/images/projects/eduverse.jpg",
    results: ["28% learning outcome improvement", "1M+ active learners", "Real-time personalization"],
    href: "/portfolio/eduverse",
  },
  {
    id: 5,
    title: "SupplyChain IQ",
    description: "End-to-end supply chain visibility platform with predictive analytics and automated optimization.",
    category: "Cloud Solutions",
    industry: "Logistics",
    technologies: ["Go", "gRPC", "TimescaleDB", "GCP", "Terraform"],
    image: "/images/projects/supplychain.jpg",
    results: ["22% cost reduction", "Real-time tracking", "Predictive disruption alerts"],
    href: "/portfolio/supplychain",
  },
  {
    id: 6,
    title: "FactoryOS Manufacturing",
    description: "IoT-enabled smart factory platform with predictive maintenance and digital twin capabilities.",
    category: "Digital Transformation",
    industry: "Manufacturing",
    technologies: ["C++", "MQTT", "InfluxDB", "Azure IoT", "React"],
    image: "/images/projects/factoryos.jpg",
    results: ["30% downtime reduction", "500+ connected devices", "Predictive accuracy 94%"],
    href: "/portfolio/factoryos",
  },
];

const categories = ["All", "Digital Transformation", "Custom Software", "Cloud Solutions", "AI & Machine Learning", "Web Development", "Mobile Development"];

export function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "50px" }
    );
    const section = document.getElementById("portfolio");
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative section-padding overflow-hidden"
      aria-labelledby="portfolio-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="gradient-orb orb-1" style={{ top: "0", left: "0" }} />
        <div className="gradient-orb orb-2" style={{ bottom: "0", right: "0" }} />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-12 lg:mb-16",
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            Featured Work
          </span>
          <h2
            id="portfolio-heading"
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary mb-6"
          >
            Projects That
            <br />
            <span className="text-gradient">Deliver Results</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Explore our portfolio of transformative digital solutions across industries.
            Each project represents a unique challenge solved with innovation and expertise.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={cn(
            "flex flex-wrap justify-center gap-3 mb-12",
            "reveal",
            isVisible ? "visible" : ""
          )}
          style={{ transitionDelay: "0.1s" }}
          role="tablist"
          aria-label="Project categories"
        >
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              aria-controls="portfolio-panel"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300",
                activeCategory === category
                  ? "bg-accent text-accent-contrast shadow-lg shadow-accent/20"
                  : "bg-surface/90 backdrop-blur-sm border border-border text-muted hover:text-foreground hover:border-accent"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          id="portfolio-panel"
          role="tabpanel"
          aria-label={`${activeCategory} projects`}
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8",
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative bg-surface/90 backdrop-blur-sm border border-border rounded-2xl overflow-hidden card-hover"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent-blue/10" aria-hidden="true" />
                <div className="absolute inset-0 flex items-center justify-center bg-surface-muted/40">
                  <svg className="h-12 w-12 text-foreground/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                {/* Placeholder for actual image */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-semibold text-accent-contrast bg-accent backdrop-blur-sm rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Industry Badge */}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 text-xs font-medium text-foreground bg-surface/90 backdrop-blur-sm rounded-full border border-border">
                    {project.industry}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="w-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="px-2 py-1 text-xs font-medium text-white bg-white/20 backdrop-blur-sm rounded">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 text-xs font-medium text-white/80 bg-white/10 backdrop-blur-sm rounded">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                    <Link
                      href={project.href}
                      className="inline-flex items-center gap-2 text-white font-semibold hover:text-accent transition-colors"
                    >
                      View Case Study
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display font-semibold text-xl text-primary mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-base leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Results */}
                <div className="flex flex-wrap gap-4 mb-4">
                  {project.results.map((result, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-sm text-muted">
                      <svg className="h-4 w-4 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{result}</span>
                    </div>
                  ))}
                </div>

                {/* Link */}
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors link-underline"
                >
                  Read full case study
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div
          className={cn(
            "mt-12 lg:mt-16 text-center",
            "reveal",
            isVisible ? "visible" : ""
          )}
          style={{ transitionDelay: "0.5s" }}
        >
          <Link href="/portfolio">
            <Button variant="secondary" size="lg">
              View All Projects
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}