"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { RevealBlock } from "@/components/ui/RevealBlock";
import {
  ENQUIRY_SERVICE_OPTIONS,
  validateEnquiryPayload,
  validateSingleField,
  type EnquiryFieldErrors,
  type EnquiryFieldName,
  type EnquiryFormValues,
} from "@/lib/enquiryValidation";
import { cn } from "@/lib/utils";

interface ServiceEnquiryFormProps {
  defaultService: string;
}

export function ServiceEnquiryForm({
  defaultService,
}: ServiceEnquiryFormProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: defaultService,
    message: "",
    website: "",
  });

  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnquiryFieldName, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [serverError, setServerError] = useState<string>("");
  const formLoadedAtRef = useRef<number>(0);
  const submitLockRef = useRef(false);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleFieldChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (name === "website") return;

    const field = name as EnquiryFieldName;
    if (touched[field] || errors[field]) {
      const nextErr = validateSingleField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }

    if (submitStatus === "error") {
      setSubmitStatus("idle");
      setServerError("");
    }
  };

  const handleFieldBlur = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === "website") return;

    const field = name as EnquiryFieldName;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErr = validateSingleField(field, value);
    setErrors((prev) => ({ ...prev, [field]: nextErr }));
  };

  const handleReset = () => {
    setValues({
      fullName: "",
      email: "",
      phone: "",
      company: "",
      service: defaultService,
      message: "",
      website: "",
    });
    setErrors({});
    setTouched({});
    setSubmitStatus("idle");
    setServerError("");
    formLoadedAtRef.current = Date.now();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    const validation = validateEnquiryPayload(values);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      company: true,
      service: true,
      message: true,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitStatus("error");
      setServerError("Please fix the highlighted fields before submitting.");
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setServerError("");
    setErrors({});

    try {
      const sourceUrl =
        typeof window !== "undefined" ? window.location.href : "";

      const response = await fetch("/api/service-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          sourceUrl,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        error?: string;
        fieldErrors?: EnquiryFieldErrors;
      };

      if (!response.ok || !payload.success) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitStatus("error");
        setServerError(
          payload.error ||
            "Unable to deliver your enquiry right now. Please try again shortly."
        );
        return;
      }

      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
      setServerError(
        "A network error occurred while sending your enquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const inputBaseClass = (hasError: boolean) =>
    cn(
      "w-full rounded-xl border px-4 py-3 text-sm text-foreground bg-surface-muted/85 placeholder:text-muted/60 transition-all duration-200",
      "focus:outline-none focus:ring-2 focus:border-transparent",
      hasError
        ? "border-red-500/80 dark:border-red-400/80 bg-red-500/[0.04] focus:ring-red-500/60"
        : "border-border hover:border-[#ef8229]/50 focus:ring-[#ef8229]"
    );

  return (
    <Section
      id="service-enquiry"
      showBackground={true}
      backgroundIntensity={0.45}
      showGrid={true}
      showOrbs={false}
      showParticles={false}
      padding="lg"
      className="relative overflow-hidden"
    >
      {/* Orange & Blue Ambient Accent Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#f3472e]/10 dark:bg-[#f3472e]/18 blur-3xl" />
        <div className="absolute -bottom-24 right-1/5 h-96 w-96 rounded-full bg-[#224fa3]/12 dark:bg-[#224fa3]/22 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Intro Column */}
          <RevealBlock className="lg:col-span-5 space-y-6" delayMs={40}>
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#f3472e]/12 via-[#ef8229]/10 to-[#224fa3]/12 border border-[#ef8229]/35 text-[#d94814] dark:text-[#ef8229] text-xs font-bold uppercase tracking-[0.18em]">
              <span
                className="h-2 w-2 rounded-full bg-[#f3472e] animate-pulse"
                aria-hidden="true"
              />
              <span>Project Enquiry</span>
            </div>

            <h2
              id="service-enquiry-heading"
              className="ny7-h2 !text-3xl sm:!text-4xl lg:!text-[44px] leading-[1.08]"
            >
              Let&apos;s Discuss Your{" "}
              <span className="bg-gradient-to-r from-[#f3472e] via-[#ef8229] to-[#224fa3] bg-clip-text text-transparent">
                Project
              </span>
            </h2>

            <p className="text-sm sm:text-base text-foreground-body leading-relaxed">
              Ready to elevate your{" "}
              <span className="font-semibold text-foreground">
                {defaultService}
              </span>{" "}
              initiatives? Share a few details below and our specialists will
              follow up directly with tailored recommendations, timelines, and
              next steps.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  title: "Direct Specialist Review",
                  detail:
                    "Delivered straight to info@vionsysglobal.com with your project scope.",
                },
                {
                  title: "Response Within 24 Hours",
                  detail:
                    "Structured feedback and clear roadmap options within one business day.",
                },
                {
                  title: "Strict Confidentiality",
                  detail:
                    "Your ideas, metrics, and brand materials remain protected.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-border/80 bg-surface/75 p-4 transition-all duration-300 hover:border-[#ef8229]/45"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f3472e]/15 via-[#ef8229]/12 to-[#224fa3]/18 text-[#f3472e] dark:text-[#ef8229] border border-[#ef8229]/30"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      {item.title}
                    </div>
                    <div className="text-xs text-muted mt-0.5 leading-relaxed">
                      {item.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Right Form Card */}
          <RevealBlock className="lg:col-span-7" delayMs={140}>
            <div className="rounded-3xl border border-slate-200/90 dark:border-[#ef8229]/25 bg-surface/95 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-xl dark:shadow-[0_24px_70px_rgba(243,71,46,0.10),0_12px_40px_rgba(34,79,163,0.12)]">
              {submitStatus === "success" ? (
                <div className="py-10 text-center space-y-5" role="status">
                  <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f3472e]/15 to-[#224fa3]/20 border border-[#ef8229]/35 text-[#f3472e] dark:text-[#ef8229]">
                    <svg
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-foreground">
                      Enquiry Delivered!
                    </h3>
                    <p className="text-sm sm:text-base text-foreground-body leading-relaxed">
                      Thank you,{" "}
                      <span className="font-semibold text-foreground">
                        {values.fullName}
                      </span>
                      . Your{" "}
                      <span className="font-semibold bg-gradient-to-r from-[#f3472e] via-[#ef8229] to-[#224fa3] bg-clip-text text-transparent">
                        {values.service}
                      </span>{" "}
                      enquiry has been sent to our team. We&apos;ll reply to{" "}
                      <span className="font-medium">{values.email}</span> within
                      24 hours.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ef8229]/40 bg-gradient-to-r from-[#f3472e]/10 to-[#224fa3]/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#d94814] dark:text-[#ef8229] hover:from-[#f3472e] hover:via-[#ef8229] hover:to-[#224fa3] hover:text-white hover:border-transparent transition-all cursor-pointer"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                  aria-busy={isSubmitting}
                >
                  {/* Anti-spam Honeypot */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="enquiry-website">Website</label>
                    <input
                      id="enquiry-website"
                      type="text"
                      name="website"
                      value={values.website || ""}
                      onChange={handleFieldChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {submitStatus === "error" && serverError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3.5 text-sm text-red-700 dark:text-red-300"
                    >
                      <svg
                        className="h-5 w-5 shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01M4.93 19h14.14c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.2 16c-.77 1.33.19 3 1.73 3z"
                        />
                      </svg>
                      <span>{serverError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-fullName"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-foreground mb-2"
                      >
                        Full Name{" "}
                        <span className="text-[#f3472e] dark:text-[#ef8229]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="enquiry-fullName"
                        type="text"
                        name="fullName"
                        value={values.fullName}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        placeholder="Alex Morgan"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "enquiry-fullName-error" : undefined
                        }
                        className={inputBaseClass(Boolean(errors.fullName))}
                      />
                      {errors.fullName && (
                        <p
                          id="enquiry-fullName-error"
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-foreground mb-2"
                      >
                        Email Address{" "}
                        <span className="text-[#f3472e] dark:text-[#ef8229]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        name="email"
                        value={values.email}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        required
                        maxLength={150}
                        autoComplete="email"
                        placeholder="alex@company.com"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "enquiry-email-error" : undefined
                        }
                        className={inputBaseClass(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p
                          id="enquiry-email-error"
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-foreground mb-2"
                      >
                        Phone Number{" "}
                        <span className="text-[#f3472e] dark:text-[#ef8229]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        name="phone"
                        value={values.phone}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        required
                        maxLength={25}
                        autoComplete="tel"
                        placeholder="+1 (555) 234-5678"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "enquiry-phone-error" : undefined
                        }
                        className={inputBaseClass(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Company Name (Optional) */}
                    <div>
                      <label
                        htmlFor="enquiry-company"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-foreground mb-2"
                      >
                        Company Name{" "}
                        <span className="text-[11px] font-normal lowercase tracking-normal text-muted">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="enquiry-company"
                        type="text"
                        name="company"
                        value={values.company}
                        onChange={handleFieldChange}
                        onBlur={handleFieldBlur}
                        maxLength={120}
                        autoComplete="organization"
                        placeholder="Acme Technologies"
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={
                          errors.company ? "enquiry-company-error" : undefined
                        }
                        className={inputBaseClass(Boolean(errors.company))}
                      />
                      {errors.company && (
                        <p
                          id="enquiry-company-error"
                          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                        >
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service Interested In */}
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-bold uppercase tracking-[0.14em] text-foreground mb-2"
                    >
                      Service Interested In{" "}
                      <span className="text-[#f3472e] dark:text-[#ef8229]" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={values.service}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      required
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? "enquiry-service-error" : undefined
                      }
                      className={inputBaseClass(Boolean(errors.service))}
                    >
                      {ENQUIRY_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p
                        id="enquiry-service-error"
                        className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="enquiry-message"
                        className="block text-xs font-bold uppercase tracking-[0.14em] text-foreground"
                      >
                        Message{" "}
                        <span className="text-[#f3472e] dark:text-[#ef8229]" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span className="text-[11px] text-muted tabular-nums">
                        {values.message.length} / 2000
                      </span>
                    </div>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      value={values.message}
                      onChange={handleFieldChange}
                      onBlur={handleFieldBlur}
                      required
                      minLength={10}
                      maxLength={2000}
                      rows={5}
                      disabled={isSubmitting}
                      placeholder={`Tell us about your ${defaultService.toLowerCase()} goals, timeline, and key requirements...`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "enquiry-message-error" : undefined
                      }
                      className={cn(
                        inputBaseClass(Boolean(errors.message)),
                        "resize-y min-h-[130px]"
                      )}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "w-full inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 cursor-pointer",
                      "bg-gradient-to-r from-[#f3472e] via-[#ef8229] to-[#224fa3] shadow-[0_10px_30px_rgba(243,71,46,0.30)]",
                      "hover:brightness-110 hover:shadow-[0_14px_38px_rgba(34,79,163,0.40)] active:scale-[0.99]",
                      "disabled:opacity-65 disabled:cursor-not-allowed"
                    )}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="h-4 w-4 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="3"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
                          />
                        </svg>
                        <span>Sending Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Enquiry</span>
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-muted">
                    Protected against spam &bull; Or reach us directly at{" "}
                    <Link
                      href="mailto:info@vionsysglobal.com"
                      className="text-[#f3472e] dark:text-[#ef8229] hover:text-[#224fa3] dark:hover:text-[#60a5fa] hover:underline font-medium transition-colors"
                    >
                      info@vionsysglobal.com
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </Section>
  );
}
