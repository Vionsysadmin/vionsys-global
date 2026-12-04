import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export interface LegalSection {
  heading: string;
  body: string;
}

interface LegalPageProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

/**
 * Shared layout for policy and legal documentation pages linked from the footer and forms.
 */
export function LegalPage({ title, subtitle, lastUpdated, sections }: LegalPageProps) {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 bg-background pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="container-ny7 max-w-4xl">
          <div className="mb-10 border-b border-border pb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
              Legal &amp; Compliance
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-foreground mb-4">
              {title}
            </h1>
            <p className="text-base text-muted leading-relaxed mb-3">{subtitle}</p>
            <p className="text-xs text-muted-subtle">Last updated: {lastUpdated}</p>
          </div>

          <div className="space-y-8">
            {sections.map((section) => (
              <section key={section.heading} className="space-y-2.5">
                <h2 className="font-display font-semibold text-xl text-foreground">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-foreground-body leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="text-muted">
              Questions? Contact{" "}
              <a href="mailto:info@vionsysglobal.com" className="text-accent hover:underline">
                info@vionsysglobal.com
              </a>
            </span>
            <Link href="/contact" className="text-accent font-semibold hover:underline">
              Contact Our Team &rarr;
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
