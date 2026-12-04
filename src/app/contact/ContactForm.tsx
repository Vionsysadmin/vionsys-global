"use client";

import { useEffect, useRef, useState, FormEvent, ChangeEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { validateEnquiryPayload, type EnquiryFieldErrors } from "@/lib/enquiryValidation";

const formFields = [
  { name: "firstName", label: "First Name", type: "text", required: true, placeholder: "John" },
  { name: "lastName", label: "Last Name", type: "text", required: true, placeholder: "Doe" },
  { name: "email", label: "Work Email", type: "email", required: true, placeholder: "john@company.com" },
  { name: "company", label: "Company", type: "text", required: false, placeholder: "Acme Inc." },
  { name: "phone", label: "Phone Number", type: "tel", required: true, placeholder: "+1 (555) 000-0000" },
  { name: "projectType", label: "Project Type", type: "select", required: true, options: [
    "Digital Transformation",
    "Custom Software Development",
    "Cloud Solutions",
    "AI & Machine Learning",
    "Mobile App Development",
    "Web Development",
    "Other",
  ]},
  { name: "budget", label: "Budget Range", type: "select", required: false, options: [
    "Under $25,000",
    "$25,000 - $50,000",
    "$50,000 - $100,000",
    "$100,000 - $250,000",
    "$250,000 - $500,000",
    "$500,000+",
  ]},
  { name: "timeline", label: "Timeline", type: "select", required: false, options: [
    "ASAP",
    "1-3 months",
    "3-6 months",
    "6-12 months",
    "Flexible",
  ]},
];

export function ContactForm() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [website, setWebsite] = useState("");
  const formLoadedAtRef = useRef<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fullName = [formData.firstName, formData.lastName]
      .map((v) => (v || "").trim())
      .filter(Boolean)
      .join(" ");

    const detailsParts = [
      (formData.message || "").trim(),
      formData.budget ? `Budget Range: ${formData.budget}` : "",
      formData.timeline ? `Timeline: ${formData.timeline}` : "",
    ].filter(Boolean);

    const payload = {
      fullName,
      email: formData.email || "",
      phone: formData.phone || "",
      company: formData.company || "",
      service: formData.projectType || "",
      message: detailsParts.join("\n\n"),
      sourceUrl: typeof window !== "undefined" ? window.location.href : "/contact",
      website,
      formLoadedAt: formLoadedAtRef.current,
    };

    const validation = validateEnquiryPayload(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitStatus("error");
      setErrorMessage("Please fill out all required fields accurately (including valid email, phone, project type, and at least 10 characters in project details).");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/service-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as {
        success?: boolean;
        error?: string;
        fieldErrors?: EnquiryFieldErrors;
      };

      if (!response.ok || !json.success) {
        if (json.fieldErrors) setFieldErrors(json.fieldErrors);
        setSubmitStatus("error");
        setErrorMessage(
          json.error || "Unable to send your message right now. Please email info@vionsysglobal.com."
        );
        return;
      }

      setSubmitStatus("success");
      setFormData({});
      setWebsite("");
    } catch {
      setSubmitStatus("error");
      setErrorMessage("Network error while sending your message. Please try again shortly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface/90 backdrop-blur-sm border border-border rounded-3xl p-8 lg:p-10">
      {submitStatus === "success" ? (
        <div className="text-center py-12" role="alert">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent mb-6">
            <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="font-display font-bold text-2xl text-primary mb-3">Message Sent!</h2>
          <p className="text-muted mb-6">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
          <Button variant="secondary" onClick={() => setSubmitStatus("idle")}>
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {submitStatus === "error" && errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
            >
              <p>{errorMessage}</p>
              {Object.values(fieldErrors).length > 0 && (
                <ul className="mt-1 list-disc list-inside text-xs space-y-0.5">
                  {Object.values(fieldErrors).map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-6">
            {formFields.slice(0, 5).map((field) => (
              <div key={field.name} className={cn(field.name === "company" && "sm:col-span-2")}>
                <label htmlFor={field.name} className="block text-sm font-medium text-primary mb-2">
                  {field.label} {field.required && <span className="text-accent" aria-hidden="true">*</span>}
                </label>
                {field.type === "select" ? (
                  <select
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    required={field.required}
                    className="w-full px-4 py-3 bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  >
                    <option value="" disabled>
                      Select {field.label.toLowerCase()}
                    </option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                    autoComplete={field.name === "email" ? "email" : field.name === "phone" ? "tel" : "on"}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {formFields.slice(5).map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="block text-sm font-medium text-primary mb-2">
                  {field.label} {field.required && <span className="text-accent" aria-hidden="true">*</span>}
                </label>
                <select
                  id={field.name}
                  name={field.name}
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                  required={field.required}
                  className="w-full px-4 py-3 bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                >
                  <option value="" disabled>
                    Select {field.label.toLowerCase()}
                  </option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
              Project Details <span className="text-accent" aria-hidden="true">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message || ""}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Tell us about your project, goals, challenges, and any specific requirements..."
              className="w-full px-4 py-3 bg-surface-muted border border-border rounded-lg text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all resize-y min-h-[120px]"
            />
          </div>

          <Button type="submit" fullWidth isLoading={isSubmitting} size="lg">
            Submit Project Inquiry
          </Button>

          <p className="text-center text-sm text-muted">
            By submitting this form, you agree to our <Link href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link> and <Link href="/terms-and-conditions" className="text-accent hover:underline">Terms of Service</Link>.
          </p>
        </form>
      )}
    </div>
  );
}