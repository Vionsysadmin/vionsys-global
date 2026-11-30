"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  href: string;
  color: string;
  gradient: string;
}

const services: Service[] = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Digital Transformation",
    description: "End-to-end digital transformation strategy and execution. Modernize legacy systems, optimize processes, and unlock new revenue streams with cutting-edge technology.",
    features: ["Legacy Modernization", "Process Automation", "Cloud Migration", "DevOps Implementation", "Change Management"],
    href: "/services/digital-transformation",
    color: "from-blue-500 to-cyan-500",
    gradient: "bg-gradient-to-br from-blue-500/10 to-cyan-500/10",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: "Custom Software Development",
    description: "Bespoke software solutions tailored to your unique business needs. From enterprise applications to SaaS platforms, we build scalable, maintainable software.",
    features: ["Enterprise Applications", "SaaS Development", "API Development", "Microservices", "System Integration"],
    href: "/services/custom-software",
    color: "from-purple-500 to-pink-500",
    gradient: "bg-gradient-to-br from-purple-500/10 to-pink-500/10",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Cloud Solutions",
    description: "Comprehensive cloud strategy, migration, and management. Leverage AWS, Azure, and GCP for scalable infrastructure, serverless architectures, and cost optimization.",
    features: ["Cloud Migration", "Serverless Architecture", "Infrastructure as Code", "Cost Optimization", "Multi-cloud Strategy"],
    href: "/services/cloud",
    color: "from-orange-500 to-red-500",
    gradient: "bg-gradient-to-br from-orange-500/10 to-red-500/10",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "AI & Machine Learning",
    description: "Transform data into intelligence with custom AI/ML solutions. From predictive analytics to generative AI, we build models that drive business value.",
    features: ["Predictive Analytics", "Natural Language Processing", "Computer Vision", "Generative AI", "MLOps & Model Deployment"],
    href: "/services/ai-ml",
    color: "from-green-500 to-teal-500",
    gradient: "bg-gradient-to-br from-green-500/10 to-teal-500/10",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications that delight users. iOS, Android, React Native, Flutter — we choose the right stack for your needs.",
    features: ["iOS Development", "Android Development", "React Native", "Flutter", "App Store Optimization"],
    href: "/services/mobile",
    color: "from-indigo-500 to-blue-500",
    gradient: "bg-gradient-to-br from-indigo-500/10 to-blue-500/10",
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
      </svg>
    ),
    title: "Web Development",
    description: "High-performance web applications and progressive web apps. Modern frontend frameworks, headless CMS, and optimized delivery for global audiences.",
    features: ["Next.js & React", "Vue.js & Nuxt", "Headless CMS", "PWA Development", "Performance Optimization"],
    href: "/services/web",
    color: "from-teal-500 to-cyan-500",
    gradient: "bg-gradient-to-br from-teal-500/10 to-cyan-500/10",
  },
];

export function Services() {
  const [isVisible, setIsVisible] = useState(false);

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
    const section = document.getElementById("services");
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      className="relative section-padding overflow-hidden"
      aria-labelledby="services-heading"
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
            "text-center max-w-3xl mx-auto mb-16 lg:mb-20",
            "reveal",
            isVisible ? "visible" : ""
          )}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
            Our Core Services
          </span>
          <h2
            id="services-heading"
            className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary mb-6"
          >
            Solutions Designed for{" "}
            <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            We deliver comprehensive technology solutions across the full digital lifecycle.
            Each service is backed by deep expertise, proven methodologies, and a commitment to measurable outcomes.
          </p>
        </div>

        {/* Services Grid */}
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8",
            "reveal",
            isVisible ? "visible" : ""
          )}
          role="list"
          aria-label="Services"
        >
          {services.map((service, index) => (
            <article
              key={service.title}
              className={cn(
                "group relative p-8 bg-white/80 backdrop-blur-sm border border-border rounded-2xl card-hover",
                service.gradient
              )}
              role="listitem"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Icon Wrapper */}
              <div
                className={cn(
                  "relative inline-flex h-14 w-14 items-center justify-center rounded-xl mb-6 transition-all duration-300 group-hover:scale-110",
                  `bg-gradient-to-br ${service.color}`
                )}
                aria-hidden="true"
              >
                <span className="text-white">{service.icon}</span>
                <span className="absolute inset-0 rounded-xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: service.color }} />
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-xl text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-muted text-base leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6" aria-label={`${service.title} features`}>
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted">
                    <svg className="h-4 w-4 text-accent flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Link */}
              <Link
                href={service.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors link-underline group"
              >
                Learn more
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </article>
          ))}
        </div>

        {/* View All Services CTA */}
        <div
          className={cn(
            "mt-12 lg:mt-16 text-center",
            "reveal",
            isVisible ? "visible" : ""
          )}
          style={{ transitionDelay: "0.5s" }}
        >
          <Link href="/services">
            <Button variant="secondary" size="lg">
              View All Services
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