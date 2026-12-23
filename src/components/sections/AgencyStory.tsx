import Link from "next/link";
import { Section } from "@/components/layout/Section";

export function AgencyStory() {
  return (
    <Section
      id="agency-story"
      showBackground={true}
      backgroundIntensity={0.6}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Text Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="ny7-tag">
            <span>AGENCY PHILOSOPHY</span>
          </div>

          <h2 className="ny7-h2 leading-tight">
            Good Design. Smart Strategy. Stronger Brands.
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-foreground-body leading-relaxed">
            <p>
              Vionsys Global brings creative thinking and digital expertise together to help businesses build a stronger online presence. As a web design and digital marketing agency, we combine custom website design, graphic design, strategic branding and e-commerce solutions to create digital experiences that support business growth.
            </p>
            <p className="text-sm sm:text-base text-muted">
              Every project starts with understanding your brand, audience and business goals. Through market research, thoughtful design and strategic digital marketing, we build websites that look distinctive, perform seamlessly and help businesses stand out across the USA and global markets.
            </p>
          </div>

          <div className="pt-2">
            <Link href="/about" className="btn-ny7-primary">
              <span>READ MORE</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Agency Feature Card */}
        <div className="lg:col-span-5">
          <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl dark:shadow-2xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest">
                VIONSYS DIGITAL STUDIO
              </div>

              <h3 className="text-2xl font-bold text-foreground tracking-tight">
                Where Creative Vision Meets Digital Excellence.
              </h3>

              <p className="text-sm text-muted leading-relaxed">
                Great digital experiences take more than good design. They need the right strategy, technology and attention to detail. Our team brings these elements together to create distinctive websites, build stronger brand identities and deliver digital experiences that move businesses forward.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "07+ Years of Digital Experience",
                  "Wix Studio & Modern Web Certified",
                  "Global Design & Digital Marketing Expertise",
                  "3-Day Project Response Window",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-foreground-body">
                    <svg className="h-4 w-4 text-accent shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}