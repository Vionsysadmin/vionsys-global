"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const formFields = [
  { name: "firstName", label: "First Name", type: "text", required: true, placeholder: "John" },
  { name: "lastName", label: "Last Name", type: "text", required: true, placeholder: "Doe" },
  { name: "email", label: "Work Email", type: "email", required: true, placeholder: "john@company.com" },
  { name: "company", label: "Company", type: "text", required: false, placeholder: "Acme Inc." },
  { name: "phone", label: "Phone Number", type: "tel", required: false, placeholder: "+1 (555) 000-0000" },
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitStatus("success");
    setFormData({});
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-border rounded-3xl p-8 lg:p-10">
      {submitStatus === "success" ? (
        <div className="text-center py-12" role="alert">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent mb-6">
            <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="font-display font-bold text-2xl text-primary mb-3">Message Sent!</h2>
          <p className="text-muted mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
          <Button variant="secondary" onClick={() => setSubmitStatus("idle")}>
            Send Another Message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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
                    className="w-full px-4 py-3 bg-white border border-border rounded-lg text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-[border-color,box-shadow] duration-200"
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
                    className="w-full px-4 py-3 bg-white border border-border rounded-lg text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-[border-color,box-shadow] duration-200"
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
                  className="w-full px-4 py-3 bg-white border border-border rounded-lg text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-[border-color,box-shadow] duration-200"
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
              className="w-full px-4 py-3 bg-white border border-border rounded-lg text-primary placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-[border-color,box-shadow] duration-200 resize-y min-h-[120px]"
            />
          </div>

          <Button type="submit" fullWidth isLoading={isSubmitting} size="lg">
            Submit Project Inquiry
          </Button>

          <p className="text-center text-sm text-muted">
            By submitting this form, you agree to our <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a> and <a href="/terms" className="text-accent hover:underline">Terms of Service</a>.
          </p>
        </form>
      )}
    </div>
  );
}