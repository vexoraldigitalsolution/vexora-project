import type { EnquiryPayload } from "@/types";

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryPayload, string>>;
  data: EnquiryPayload;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

/** Validates and sanitizes contact enquiry payloads on both client and server. */
export function validateEnquiry(
  input: Record<string, unknown>,
): EnquiryValidationResult {
  const data: EnquiryPayload = {
    name: cleanString(input.name, 120),
    email: cleanString(input.email, 160),
    company: cleanString(input.company, 120) || undefined,
    service: cleanString(input.service, 100) || undefined,
    budget: cleanString(input.budget, 60) || undefined,
    message: cleanString(input.message, 3000),
  };

  const errors: Partial<Record<keyof EnquiryPayload, string>> = {};

  if (data.name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (data.message.length < 10) {
    errors.message =
      "Please share a few details about your project (at least 10 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data,
  };
}
