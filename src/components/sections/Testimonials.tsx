import { Section } from "@/components/layout/Section";

export function Testimonials() {
  const reviews = [
    {
      author: "AGUSTIN RIVERA",
      role: "Founder & CEO",
      company: "Del Fiore Italian Market",
      stars: 5,
      quote:
        "Vionsys Digital transformed our digital presence completely. Their redesign of our store and brand identity helped us reach thousands of new customers while staying true to our heritage.",
    },
    {
      author: "RICHARD PISNOY",
      role: "Managing Director",
      company: "Silver District Productions",
      stars: 5,
      quote:
        "Unbelievable creative capability and speed. Working with the Vionsys team on our multi-channel brand launch was the smoothest experience we have ever had with an agency.",
    },
    {
      author: "HOLT MILLER",
      role: "Operations Director",
      company: "Tri State Material Handling",
      stars: 5,
      quote:
        "They took our complex industrial product line and created a modern, intuitive web experience that generates qualified commercial leads every single week.",
    },
    {
      author: "REBECCA KLINE",
      role: "Lead Clinician",
      company: "Van Derhoof Physical Therapy",
      stars: 5,
      quote:
        "From local SEO optimization to our online booking system, Vionsys Digital delivered exactly what we needed. Our new patient intake has increased by over 40% since launch.",
    },
  ];

  return (
    <Section
      id="testimonials"
      showBackground={true}
      backgroundIntensity={0.6}
      showGrid={true}
      showOrbs={true}
      showParticles={false}
      padding="lg"
    >
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
        <div className="ny7-tag justify-center">
          <span>SEE WHAT THEY SAY ABOUT US</span>
        </div>
        <h2 className="ny7-h2">
          Testimonials
        </h2>
        <p className="ny7-body text-sm sm:text-base">
          Read verified feedback from founders, executives, and leaders who partnered with us for digital growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {reviews.map((rev, idx) => (
          <div
            key={idx}
            className="bg-surface border border-border hover:border-accent/40 rounded-2xl p-8 transition-all duration-300 group flex flex-col justify-between shadow-sm dark:shadow-none"
          >
            <div className="space-y-4">
              {/* 5 Stars */}
              <div className="flex items-center gap-1 text-accent">
                {[...Array(rev.stars)].map((_, i) => (
                  <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm sm:text-base text-foreground-body leading-relaxed italic">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>

            <div className="pt-6 border-t border-border-faint mt-6 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-foreground group-hover:text-accent transition-colors">
                  {rev.author}
                </h4>
                <p className="text-[11px] text-muted-subtle uppercase tracking-wider mt-0.5">
                  {rev.role} &bull; {rev.company}
                </p>
              </div>

              <div className="h-8 w-8 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent text-xs font-bold">
                ✓
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}