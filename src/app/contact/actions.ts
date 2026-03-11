"use server";

import { headers } from "next/headers";

export type ContactFormState = {
  success?: boolean;
  error?: string;
};

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const MAX_SUBMISSIONS_PER_WINDOW = 3;
const MIN_FORM_FILL_MS = 1500;

type RateLimitEntry = {
  count: number;
  firstAttemptAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function getClientIp(headerStore: Headers): string {
  const forwardedFor = headerStore.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = headerStore.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}

function isRateLimited(clientIp: string, now: number): boolean {
  const record = rateLimitStore.get(clientIp);
  if (!record) {
    rateLimitStore.set(clientIp, { count: 1, firstAttemptAt: now });
    return false;
  }

  if (now - record.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(clientIp, { count: 1, firstAttemptAt: now });
    return false;
  }

  record.count += 1;
  rateLimitStore.set(clientIp, record);
  return record.count > MAX_SUBMISSIONS_PER_WINDOW;
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = (formData.get("name") as string)?.trim();
  const email = normalizeEmail((formData.get("email") as string) ?? "");
  const message = (formData.get("message") as string)?.trim();
  const honeypot = (formData.get("website") as string)?.trim();
  const formStartedAtRaw = (formData.get("form_started_at") as string) ?? "";
  const formStartedAt = Number(formStartedAtRaw);
  const now = Date.now();
  const headerStore = headers();
  const clientIp = getClientIp(headerStore);

  if (honeypot) {
    return { success: false, error: "Unable to send message." };
  }

  if (
    Number.isFinite(formStartedAt) &&
    formStartedAt > 0 &&
    now - formStartedAt < MIN_FORM_FILL_MS
  ) {
    return { success: false, error: "Please try again in a moment." };
  }

  if (isRateLimited(clientIp, now)) {
    return {
      success: false,
      error: "Too many messages sent recently. Please try again shortly.",
    };
  }

  if (!name) {
    return { success: false, error: "Name is required." };
  }
  if (!email) {
    return { success: false, error: "Email is required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (!message) {
    return { success: false, error: "Message is required." };
  }
  if (message.length < 20) {
    return {
      success: false,
      error: "Please provide a bit more detail (at least 20 characters).",
    };
  }
  if (message.length > 5000) {
    return { success: false, error: "Message is too long." };
  }

  const contactWebhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL?.trim();
  if (!contactWebhookUrl) {
    console.error("Contact form submission blocked: missing CONTACT_FORM_WEBHOOK_URL.");
    return {
      success: false,
      error: "Contact is temporarily unavailable. Please email directly.",
    };
  }

  try {
    const response = await fetch(contactWebhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        source: "personal-site-contact-form",
        submittedAt: new Date(now).toISOString(),
        clientIp,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Contact form delivery failed", {
        status: response.status,
        statusText: response.statusText,
      });
      return {
        success: false,
        error: "Unable to send message right now. Please try again.",
      };
    }
  } catch (error) {
    console.error("Contact form delivery error", error);
    return {
      success: false,
      error: "Unable to send message right now. Please try again.",
    };
  }

  return { success: true };
}
