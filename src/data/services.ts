export type ServiceSlug =
  | "web-design"
  | "digital-marketing"
  | "website-development"
  | "branding"
  | "seo";

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceStat {
  value: string;
  label: string;
}

export interface ServiceSubpageData {
  slug: ServiceSlug;
  letter: string;
  category: string;
  title: string;
  headlinePrefix: string;
  headlineAccent: string;
  metaDescription: string;
  heroDescription: string;
  image?: string;
  visualType?: "seo";
  stats: ServiceStat[];
  capabilitiesTitle: string;
  capabilitiesSubtitle: string;
  capabilities: ServiceCapability[];
  process: ServiceProcessStep[];
  stackLabel: string;
  stackItems: string[];
  faqs: ServiceFaq[];
}

export const SERVICE_SUBPAGES: Record<ServiceSlug, ServiceSubpageData> = {
  "web-design": {
    slug: "web-design",
    letter: "A",
    category: "UI/UX & Experience Design",
    title: "Web Design",
    headlinePrefix: "Conversion-Focused Web Design Built to",
    headlineAccent: "Earn Trust.",
    metaDescription:
      "Bespoke, responsive website design by Vionsys Global—combining strategic UX architecture, editorial visual craft, and conversion optimization.",
    heroDescription:
      "We design sleek, responsive websites that clarify your value proposition within seconds, elevate brand credibility, and guide high-intent buyers smoothly toward action.",
    image: "/images/services/webdesign.png",
    stats: [
      { value: "< 1.2s", label: "Target First Paint" },
      { value: "100%", label: "Responsive Across Screens" },
      { value: "WCAG AA", label: "Accessible Design System" },
    ],
    capabilitiesTitle: "Designed for Clarity, Speed & Conversion",
    capabilitiesSubtitle:
      "Every layout decision is grounded in buyer psychology, crisp visual hierarchy, and measurable user journeys.",
    capabilities: [
      {
        title: "UX Architecture & Wireframing",
        description:
          "Structured information architecture and intuitive page flows that eliminate friction and guide visitors straight to key conversion points.",
      },
      {
        title: "Bespoke Interface Design",
        description:
          "Custom typography, spacing, and component systems tailored to your brand personality—never cookie-cutter templates.",
      },
      {
        title: "Mobile-First Responsiveness",
        description:
          "Pixel-accurate experiences engineered to feel effortless across desktop displays, tablets, and smartphones.",
      },
      {
        title: "Interactive Motion & Micro-UX",
        description:
          "Thoughtful hover states, scroll reveals, and transitions that reinforce visual feedback without slowing performance.",
      },
      {
        title: "Design Systems & UI Kits",
        description:
          "Reusable tokens, buttons, cards, and layout patterns that keep future landing pages consistent as your team scales.",
      },
      {
        title: "Landing Page CRO",
        description:
          "High-impact campaign and product landing pages structured around social proof, sharp copy hierarchy, and clear CTAs.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery & Audit",
        description:
          "We analyze your audience, positioning, competitors, and friction points in your current user experience.",
      },
      {
        step: "02",
        title: "Wireframes & Flow",
        description:
          "We map page structures, section cadence, and conversion pathways before visual styling begins.",
      },
      {
        step: "03",
        title: "Visual Craft",
        description:
          "We apply high-contrast typography, photography, interactive components, and dual-theme polish.",
      },
      {
        step: "04",
        title: "QA & Handoff",
        description:
          "Every breakpoint, focus state, and interaction is validated prior to launch and continuous iteration.",
      },
    ],
    stackLabel: "Design Tools & Standards",
    stackItems: [
      "Figma Design Systems",
      "Responsive Grids",
      "Interactive Prototyping",
      "Core Web Vitals UX",
      "WCAG Accessibility",
      "CRO Best Practices",
    ],
    faqs: [
      {
        question: "How long does a custom website redesign take?",
        answer:
          "Most bespoke corporate and marketing website design engagements move from discovery through finalized responsive UI in 3 to 6 weeks depending on page count.",
      },
      {
        question: "Do you design for both dark and light themes?",
        answer:
          "Yes. We build tokenized color and contrast systems so your brand looks intentional and readable across light, dark, and system-preferred modes.",
      },
      {
        question: "Will we receive reusable design components?",
        answer:
          "Yes. Every project includes organized typography, color, and component specifications so your internal team can launch new pages quickly.",
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    letter: "B",
    category: "Full-Funnel Demand & Growth",
    title: "Digital Marketing",
    headlinePrefix: "Full-Funnel Campaigns Engineered for",
    headlineAccent: "Measurable ROI.",
    metaDescription:
      "Data-driven B2B digital marketing by Vionsys Global—paid acquisition, account-based campaigns, social distribution, and pipeline attribution.",
    heroDescription:
      "We help B2B and growth-stage brands attract, nurture, and convert qualified pipeline through integrated paid media, content distribution, and conversion optimization.",
    image: "/images/services/digital- marketing.png",
    stats: [
      { value: "3x", label: "Pipeline Focus" },
      { value: "85%", label: "Client Retention" },
      { value: "Multi-Channel", label: "Unified Attribution" },
    ],
    capabilitiesTitle: "Marketing Built Around Revenue, Not Vanity Clicks",
    capabilitiesSubtitle:
      "We align messaging, targeting, and landing experiences into one cohesive growth system.",
    capabilities: [
      {
        title: "Paid Search & PPC Campaigns",
        description:
          "High-intent search and retargeting campaigns structured to capture active buyer demand while controlling cost per qualified lead.",
      },
      {
        title: "B2B LinkedIn & Paid Social",
        description:
          "Precision audience targeting by role, industry, and company size to reach key decision-makers before they shortlist vendors.",
      },
      {
        title: "Content & Demand Generation",
        description:
          "Editorial assets, lead magnets, and campaign narratives that build credibility across multi-touch buying committees.",
      },
      {
        title: "Conversion Funnel Optimization",
        description:
          "Continuous A/B testing across ad creative, landing headlines, and lead-capture forms to maximize campaign ROI.",
      },
      {
        title: "Email & Lifecycle Nurturing",
        description:
          "Targeted email sequences that keep prospects engaged from initial awareness through sales conversations.",
      },
      {
        title: "Analytics & Revenue Attribution",
        description:
          "Clear dashboards connecting ad spend, traffic quality, and conversion milestones so every quarter gets smarter.",
      },
    ],
    process: [
      {
        step: "01",
        title: "ICP & Channel Audit",
        description:
          "Define ideal buyer profiles, messaging angles, and the channels with the strongest unit economics.",
      },
      {
        step: "02",
        title: "Campaign Architecture",
        description:
          "Build segmented audiences, creative variants, tracking events, and dedicated high-converting landing pages.",
      },
      {
        step: "03",
        title: "Launch & Optimize",
        description:
          "Monitor bid efficiency, creative fatigue, and lead quality weekly to reallocate budget toward top performers.",
      },
      {
        step: "04",
        title: "Scale Winning Plays",
        description:
          "Compound returns by expanding high-ROAS channels and feeding sales insights back into targeting.",
      },
    ],
    stackLabel: "Channels & Analytics Stack",
    stackItems: [
      "Google Ads",
      "LinkedIn Campaign Manager",
      "GA4 & Tag Manager",
      "HubSpot & CRM Sync",
      "Landing Page CRO",
      "Looker Studio Reporting",
    ],
    faqs: [
      {
        question: "How do you measure digital marketing success?",
        answer:
          "We track beyond impressions—focusing on qualified inquiries, pipeline contribution, cost per opportunity, and conversion velocity.",
      },
      {
        question: "Do you create the landing pages and ad creatives too?",
        answer:
          "Yes. Keeping strategy, copy, ad design, and landing-page UX under one roof ensures message match and higher conversion rates.",
      },
      {
        question: "Can you integrate with our existing CRM?",
        answer:
          "Yes, we connect form tracking, UTM attribution, and lead routing directly with HubSpot, Salesforce, Zoho, or custom webhooks.",
      },
    ],
  },
  "website-development": {
    slug: "website-development",
    letter: "C",
    category: "Full-Stack Web Engineering",
    title: "Website Development",
    headlinePrefix: "Fast, Scalable Web Engineering That",
    headlineAccent: "Performs.",
    metaDescription:
      "Modern Next.js, React, and full-stack website development by Vionsys Global—built for speed, security, SEO architecture, and reliability.",
    heroDescription:
      "We engineer modern, resilient web applications and marketing platforms with clean codebases, sub-second navigation, enterprise security, and seamless CMS workflows.",
    image: "/images/services/website development.png",
    stats: [
      { value: "99.9%", label: "Uptime Reliability" },
      { value: "Next.js", label: "Modern React Stack" },
      { value: "95+", label: "Performance Focus" },
    ],
    capabilitiesTitle: "Production Engineering Without Technical Debt",
    capabilitiesSubtitle:
      "From responsive marketing platforms to custom portals and API integrations, we ship maintainable code built to scale.",
    capabilities: [
      {
        title: "Next.js & React Frontends",
        description:
          "Server-rendered and statically optimized interfaces engineered with TypeScript, Tailwind CSS, and modern React patterns.",
      },
      {
        title: "Custom Web Applications",
        description:
          "Interactive client portals, booking workflows, dashboards, and tailored business tools built around your operations.",
      },
      {
        title: "CMS & Content Architecture",
        description:
          "Flexible structured content workflows so your marketing team can publish pages, case studies, and posts safely.",
      },
      {
        title: "Core Web Vitals Optimization",
        description:
          "Image pipelines, font loading, bundle splitting, and caching strategies engineered for snappy real-world performance.",
      },
      {
        title: "API & Third-Party Integrations",
        description:
          "Reliable connections to CRMs, payment gateways, analytics pipelines, authentication providers, and cloud services.",
      },
      {
        title: "Ongoing Maintenance & Security",
        description:
          "Proactive dependency updates, automated backups, uptime checks, and rapid engineering support after launch.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Technical Scoping",
        description:
          "Define data models, performance budgets, hosting infrastructure, and integration requirements upfront.",
      },
      {
        step: "02",
        title: "Component Engineering",
        description:
          "Build modular, accessible UI components and API layers in clean, strictly typed TypeScript.",
      },
      {
        step: "03",
        title: "Testing & Hardening",
        description:
          "Validate cross-browser behavior, responsive breakpoints, metadata, security headers, and Core Web Vitals.",
      },
      {
        step: "04",
        title: "Deploy & Support",
        description:
          "Zero-downtime deployment paired with ongoing monitoring, enhancements, and SLA maintenance.",
      },
    ],
    stackLabel: "Core Engineering Stack",
    stackItems: [
      "Next.js App Router",
      "React & TypeScript",
      "Tailwind CSS",
      "REST & GraphQL APIs",
      "Edge Caching & CDN",
      "CI/CD & Cloud Hosting",
    ],
    faqs: [
      {
        question: "Can you rebuild our slow legacy website without losing SEO?",
        answer:
          "Yes. We preserve URL structures or map clean 301 redirects, migrate structured metadata, and boost page speed to protect and grow rankings.",
      },
      {
        question: "Do you provide post-launch support and maintenance?",
        answer:
          "Yes. We offer ongoing retainers covering security updates, uptime monitoring, feature iterations, and performance tuning.",
      },
      {
        question: "Who owns the source code after delivery?",
        answer:
          "You retain full ownership of your repository, assets, and production deployments.",
      },
    ],
  },
  branding: {
    slug: "branding",
    letter: "D",
    category: "Brand Strategy & Identity",
    title: "Branding & Visual Identity",
    headlinePrefix: "Distinctive Identity Systems Buyers",
    headlineAccent: "Remember.",
    metaDescription:
      "Strategic branding and visual identity by Vionsys Global—positioning, logos, typography, color systems, and cohesive brand guidelines.",
    heroDescription:
      "We shape how your market perceives and remembers you—translating positioning strategy into iconic marks, cohesive visual languages, and clear brand guidelines.",
    image: "/images/services/branding.jpg",
    stats: [
      { value: "Unified", label: "Brand Architecture" },
      { value: "Multi-Use", label: "Print & Digital Kits" },
      { value: "Distinctive", label: "Category Positioning" },
    ],
    capabilitiesTitle: "Identity Rooted in Strategy, Crafted for Every Touchpoint",
    capabilitiesSubtitle:
      "Great visual identity gives buyers an immediate reason to trust you before a single sales call happens.",
    capabilities: [
      {
        title: "Brand Positioning & Messaging",
        description:
          "Clarifying what your company stands for, who it serves best, and the distinct voice that separates it from competitors.",
      },
      {
        title: "Logo & Mark Design",
        description:
          "Timeless primary wordmarks, icons, and responsive lockups engineered to stay sharp from favicons to signage.",
      },
      {
        title: "Color & Typography Systems",
        description:
          "Purposeful color palettes and expressive type pairings built for digital legibility and executive polish.",
      },
      {
        title: "Brand Guidelines & Playbooks",
        description:
          "Actionable documentation covering spacing rules, visual examples, imagery direction, and tone of voice.",
      },
      {
        title: "Marketing & Pitch Collateral",
        description:
          "Cohesive decks, social templates, case-study layouts, and sales collateral that keep every team member on-brand.",
      },
      {
        title: "Rebrands & Brand Refresh",
        description:
          "Modernizing established businesses for new markets, enterprise audiences, and next-stage expansion.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Brand Discovery",
        description:
          "Stakeholder workshops, audience perception mapping, and visual audits across your category.",
      },
      {
        step: "02",
        title: "Creative Direction",
        description:
          "Explore strategic moodboards, typographic voices, and distinctive symbolic concepts.",
      },
      {
        step: "03",
        title: "Identity Refinement",
        description:
          "Stress-test marks, color contrast, layouts, and real-world digital & collateral mockups.",
      },
      {
        step: "04",
        title: "Asset Delivery",
        description:
          "Hand off vector source files, digital tokens, templates, and a complete brand guideline book.",
      },
    ],
    stackLabel: "Brand Deliverables",
    stackItems: [
      "Vector Logo Suite",
      "Brand Guidelines PDF",
      "Typography & Color Tokens",
      "Pitch Deck Templates",
      "Social & Ad Kits",
      "Iconography & Patterns",
    ],
    faqs: [
      {
        question: "We already have a logo—can you modernize our brand system?",
        answer:
          "Yes. We frequently evolve existing marks while building stronger typography, color rules, web components, and messaging around them.",
      },
      {
        question: "What file formats do we receive?",
        answer:
          "You receive scalable vector formats (SVG, AI/EPS, PDF) alongside web-ready PNG/WebP variants and documented CSS/hex specs.",
      },
      {
        question: "How does branding connect to our website redesign?",
        answer:
          "When we handle both branding and web design together, your brand system translates seamlessly into live UI components with zero lost fidelity.",
      },
    ],
  },
  seo: {
    slug: "seo",
    letter: "E",
    category: "Organic & AI Search Visibility",
    title: "Search Engine Optimization (SEO)",
    headlinePrefix: "Search Authority Built for Google &",
    headlineAccent: "AI Discovery.",
    metaDescription:
      "Technical SEO, organic content strategy, and AI search visibility by Vionsys Global—built to earn compounding qualified traffic.",
    heroDescription:
      "We combine rock-solid technical architecture, intent-driven content strategy, and structured authority signals so your brand gets chosen in traditional and AI-assisted search.",
    image: "/images/services/Search Engine Optimization (SEO).png",
    stats: [
      { value: "Top 3", label: "High-Intent Focus" },
      { value: "Schema", label: "AI & Rich Search Ready" },
      { value: "Organic", label: "Compounding Traffic" },
    ],
    capabilitiesTitle: "Compounding Visibility Across Modern Search",
    capabilitiesSubtitle:
      "Sustainable SEO blends clean engineering, authoritative content, and clear topical structure.",
    capabilities: [
      {
        title: "Technical SEO & Crawl Audits",
        description:
          "Resolving indexation bottlenecks, canonical tags, redirect chains, XML sitemaps, and Core Web Vitals signals.",
      },
      {
        title: "Keyword & Buyer Intent Mapping",
        description:
          "Targeting high-commercial queries buyers actually search when evaluating partners and solutions.",
      },
      {
        title: "On-Page & Content Architecture",
        description:
          "Structuring service pages, topic clusters, headings, and internal links to build clear topical authority.",
      },
      {
        title: "Structured Data & Schema Markup",
        description:
          "Implementing JSON-LD schemas for organizations, services, FAQs, and articles to improve rich search understanding.",
      },
      {
        title: "AI Search & Answer Visibility",
        description:
          "Positioning clear, authoritative brand statements and entity signals for modern AI overviews and answer engines.",
      },
      {
        title: "Local & Multi-Region SEO",
        description:
          "Optimizing regional landing presence and verified citations across US, UAE, UK, India, and global markets.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Technical & SERP Audit",
        description:
          "Benchmark current rankings, crawl health, page performance, and competitor visibility gaps.",
      },
      {
        step: "02",
        title: "Intent Strategy",
        description:
          "Prioritize high-value commercial pages, semantic topic clusters, and schema architecture.",
      },
      {
        step: "03",
        title: "Execute & Optimize",
        description:
          "Ship technical fixes, metadata upgrades, internal linking, and high-authority editorial content.",
      },
      {
        step: "04",
        title: "Track & Compound",
        description:
          "Measure impressions, ranking movements, organic conversions, and expand winning topic clusters.",
      },
    ],
    stackLabel: "SEO & Search Tooling",
    stackItems: [
      "Google Search Console",
      "JSON-LD Schema",
      "Core Web Vitals",
      "Content Clustering",
      "Entity Optimization",
      "GA4 Organic Tracking",
    ],
    faqs: [
      {
        question: "When do SEO results typically start compounding?",
        answer:
          "Technical fixes often lift crawl health and impressions within weeks, while competitive commercial rankings typically compound over 3 to 6 months.",
      },
      {
        question: "Do you optimize for AI search assistants as well as Google?",
        answer:
          "Yes. Clear entity definitions, structured schema markup, and authoritative explanatory content help both search engines and AI systems surface your brand accurately.",
      },
      {
        question: "Do you handle technical changes directly in Next.js or our CMS?",
        answer:
          "Yes. Unlike agencies that only hand over spreadsheets, our engineers can implement metadata, sitemaps, schema, and speed improvements directly.",
      },
    ],
  },
};

export const SERVICE_SLUGS: ServiceSlug[] = [
  "web-design",
  "digital-marketing",
  "website-development",
  "branding",
  "seo",
];

export const ALL_SERVICES_LIST = SERVICE_SLUGS.map(
  (slug) => SERVICE_SUBPAGES[slug]
);
