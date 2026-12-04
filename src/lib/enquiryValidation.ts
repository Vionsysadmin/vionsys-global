export const ENQUIRY_SERVICE_OPTIONS = [
  "Web Design",
  "Digital Marketing",
  "Website Development",
  "Branding & Visual Identity",
  "Search Engine Optimization (SEO)",
] as const;

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  sourceUrl?: string;
  website?: string; // Anti-spam honeypot
  formLoadedAt?: number;
}

export type EnquiryFieldName =
  | "fullName"
  | "email"
  | "phone"
  | "company"
  | "service"
  | "message";

export type EnquiryFieldErrors = Partial<Record<EnquiryFieldName, string>>;

export interface SanitizedEnquiryData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  sourceUrl: string;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;
const CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

export function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_REGEX, "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(CONTROL_CHARS_REGEX, "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeSourceUrl(value: unknown): string {
  const cleaned = sanitizeSingleLine(value, 500);
  if (!cleaned) return "";
  try {
    const parsed = new URL(cleaned);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
    return "";
  } catch {
    // Allow relative path fallback like /services/web-design
    if (cleaned.startsWith("/")) {
      return cleaned;
    }
    return "";
  }
}

export function validateSingleField(
  field: EnquiryFieldName,
  rawValue: string
): string | undefined {
  switch (field) {
    case "fullName": {
      const val = sanitizeSingleLine(rawValue, 100);
      if (!val) return "Full name is required.";
      if (val.length < 2) return "Full name must be at least 2 characters.";
      if (rawValue.trim().length > 100) {
        return "Full name must be 100 characters or fewer.";
      }
      return undefined;
    }
    case "email": {
      const val = sanitizeSingleLine(rawValue, 150);
      if (!val) return "Email address is required.";
      if (rawValue.trim().length > 150) {
        return "Email address must be 150 characters or fewer.";
      }
      if (!EMAIL_REGEX.test(val)) {
        return "Please enter a valid email address.";
      }
      return undefined;
    }
    case "phone": {
      const val = sanitizeSingleLine(rawValue, 25);
      if (!val) return "Phone number is required.";
      if (rawValue.trim().length > 25) {
        return "Phone number must be 25 characters or fewer.";
      }
      if (!PHONE_ALLOWED_REGEX.test(val)) {
        return "Phone number may only contain digits, spaces, +, -, and parentheses.";
      }
      const digits = val.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        return "Please enter a valid phone number (7 to 15 digits).";
      }
      return undefined;
    }
    case "company": {
      if (rawValue.trim().length > 120) {
        return "Company name must be 120 characters or fewer.";
      }
      return undefined;
    }
    case "service": {
      const val = sanitizeSingleLine(rawValue, 100);
      if (!val) return "Please select a service.";
      return undefined;
    }
    case "message": {
      const val = sanitizeMultiline(rawValue, 2000);
      if (!val) return "Please tell us a bit about your project.";
      if (val.length < 10) {
        return "Message must be at least 10 characters.";
      }
      if (rawValue.trim().length > 2000) {
        return "Message must be 2000 characters or fewer.";
      }
      return undefined;
    }
  }
}

export function validateEnquiryPayload(
  payload: Partial<EnquiryFormValues>
): {
  valid: boolean;
  data: SanitizedEnquiryData;
  errors: EnquiryFieldErrors;
} {
  const fullNameRaw = typeof payload.fullName === "string" ? payload.fullName : "";
  const emailRaw = typeof payload.email === "string" ? payload.email : "";
  const phoneRaw = typeof payload.phone === "string" ? payload.phone : "";
  const companyRaw = typeof payload.company === "string" ? payload.company : "";
  const serviceRaw = typeof payload.service === "string" ? payload.service : "";
  const messageRaw = typeof payload.message === "string" ? payload.message : "";

  const errors: EnquiryFieldErrors = {};

  const checks: [EnquiryFieldName, string][] = [
    ["fullName", fullNameRaw],
    ["email", emailRaw],
    ["phone", phoneRaw],
    ["company", companyRaw],
    ["service", serviceRaw],
    ["message", messageRaw],
  ];

  for (const [field, val] of checks) {
    const err = validateSingleField(field, val);
    if (err) {
      errors[field] = err;
    }
  }

  const data: SanitizedEnquiryData = {
    fullName: sanitizeSingleLine(fullNameRaw, 100),
    email: sanitizeSingleLine(emailRaw, 150).toLowerCase(),
    phone: sanitizeSingleLine(phoneRaw, 25),
    company: sanitizeSingleLine(companyRaw, 120),
    service: sanitizeSingleLine(serviceRaw, 100),
    message: sanitizeMultiline(messageRaw, 2000),
    sourceUrl: sanitizeSourceUrl(payload.sourceUrl),
  };

  return {
    valid: Object.keys(errors).length === 0,
    data,
    errors,
  };
}
