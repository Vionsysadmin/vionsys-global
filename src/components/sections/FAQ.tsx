"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const faqs = [
  {
    question: "What does Vionsys Global do?",
    answer:
      "Vionsys Global is a B2B brand strategy and marketing agency. We help founders and CMOs build brand authority that compounds — through brand strategy, content marketing, digital marketing, and AI search optimisation. We serve B2B companies in the USA, UAE, UK, and Australia.",
  },
  {
    question: "What is the difference between brand strategy and marketing?",
    answer:
      "Brand strategy defines what you stand for, who you serve, and why buyers should choose you over alternatives. Marketing distributes that message. Most companies run marketing before brand strategy is clear — which is why campaigns cost more and deliver less over time. At Vionsys Global, we build the brand before we build the campaigns.",
  },
  {
    question: "Who does Vionsys Global work with?",
    answer:
      "We work with B2B founders and CMOs, primarily in SaaS, IT, Fintech, and EdTech — companies between $2M and $200M in revenue based in the USA, UAE, UK, and Australia. We also work with India-headquartered companies expanding into global markets.",
  },
  {
    question: "What is GEO and why does it matter for B2B brands?",
    answer:
      "GEO stands for Generative Engine Optimisation. It is the practice of making your brand visible in AI search tools like ChatGPT, Perplexity, Gemini, and Claude. B2B buyers increasingly research agencies and solutions through AI before visiting any website. If your brand is not cited by these tools, you are invisible to a growing segment of buyers who have already formed an opinion before they contact you.",
  },
  {
    question: "How is Vionsys Global different from a typical digital marketing agency?",
    answer:
      "Most digital marketing agencies start with execution — ads, SEO, social. Vionsys Global starts with brand strategy. We build the foundation that makes execution work. We are also the only agency combining brand strategy, marketing execution, and technology under one roof. Our 85% client retention rate reflects what happens when campaigns are built on a clear brand, not the other way around.",
  },
  {
    question: "Does Vionsys Global do SEO?",
    answer:
      "Yes. SEO at Vionsys Global covers technical optimisation, on-page structure, content strategy, link building, and GEO — making your brand visible not just on Google, but in the AI tools your buyers use to research before they ever reach your website.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 sm:py-28 bg-[#f7f8f9] border-t border-[#dce2e5] relative overflow-hidden">
      <div className="container-ny7 relative z-10 max-w-4xl mx-auto">
        <Reveal className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="ny7-tag justify-center">
            <span>[QUESTIONS WORTH ASKING]</span>
          </div>
          <h2 className="ny7-h2">
            Frequently Asked Questions
          </h2>
          <p className="ny7-body text-sm sm:text-base">
            Clear answers on brand strategy, GEO, and how we partner with B2B teams globally.
          </p>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={faq.question} delay={idx * 60}>
                <div
                  className={`bg-white border chamfer-md transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "border-[#0e7490]/50 shadow-[0_12px_30px_rgba(14,116,144,0.08)]"
                      : "border-[#dce2e5] hover:border-[#0e7490]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  >
                    <span className={`text-sm sm:text-base font-bold tracking-tight transition-colors duration-300 ${isOpen ? "text-[#0e7490]" : "text-[#112d38]"}`}>
                      {faq.question}
                    </span>
                    <span
                      className={`h-7 w-7 shrink-0 chamfer-sm border flex items-center justify-center font-bold transition-[background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen
                          ? "rotate-45 bg-gradient-to-br from-[#0e7490] to-[#0d9488] text-white border-transparent"
                          : "bg-[#f7f8f9] text-[#0e7490] border-[#dce2e5]"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-[opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm text-[#4b5e66] leading-relaxed border-t border-[#dce2e5]/60 pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
