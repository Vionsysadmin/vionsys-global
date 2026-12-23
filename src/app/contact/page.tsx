import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Vionsys Global for your digital transformation needs. Free consultation, rapid prototyping, and 24/7 support.",
};

export default function ContactPage() {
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
                Get in Touch
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-primary mb-6">
                Good Things Begin With a
                <br />
                <span className="text-gradient">Conversation.</span>
              </h1>
              <p className="text-lg text-muted leading-relaxed">
                Whether you have a project in mind, a business challenge to address or an idea you&apos;d like to explore, we&apos;d love to hear from you. Tell us what you&apos;re looking to achieve, and let&apos;s see how Vionsys Global can help. Our team will be in touch within 24 hours.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Contact Form */}
              <ContactForm />

              {/* Contact Info */}
              <div className="space-y-8">
                <div className="bg-surface/90 backdrop-blur-sm border border-border rounded-3xl p-8 lg:p-10">
                  <h2 className="font-display font-bold text-2xl text-primary mb-6">Other Ways to Connect</h2>

                  <div className="space-y-6">
                    {[
                      {
                        icon: (
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        ),
                        title: "Email Us",
                        value: "info@vionsysglobal.com",
                        href: "mailto:info@vionsysglobal.com",
                      },
                      {
                        icon: (
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        ),
                        title: "Call Us",
                        value: "+91 9223001982",
                        href: "tel:+919223001982",
                      },
                      {
                        icon: (
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        ),
                        title: "Visit Us",
                        value: "502, Tower 1, World Trade Center Kharadi, Pune - 411014",
                        href: "https://www.google.com/maps/search/?api=1&query=502%2C+Tower+1%2C+World+Trade+Center+Kharadi%2C+Pune+-+411014",
                      },
                    ].map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-all duration-300"
                      >
                        <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                          {item.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-primary">{item.title}</h3>
                          <p className="text-muted">{item.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Google Map Pinpointing Exact Office Address */}
                <div className="bg-surface/90 backdrop-blur-sm border border-border rounded-3xl p-3 sm:p-4">
                  <div className="relative w-full h-[340px] sm:h-[380px] overflow-hidden rounded-2xl border border-border bg-surface-muted">
                    <iframe
                      title="502, Tower 1, World Trade Center Kharadi, Pune - 411014"
                      src="https://maps.google.com/maps?q=502%2C%20Tower%201%2C%20World%20Trade%20Center%20Kharadi%2C%20Pune%20-%20411014&t=m&z=17&ie=UTF8&iwloc=&output=embed"
                      className="w-full h-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}