import { NextResponse } from "next/server";
import { validateEnquiry } from "@/lib/validators";

async function verifyTurnstile(token: string, secret: string): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token });
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body,
    },
  );
  if (!res.ok) return false;
  const json = (await res.json()) as { success?: boolean };
  return Boolean(json.success);
}

// Phase 8: Contact Form & Enquiry API Endpoint
// Phase 12: Forwards validated enquiries to Laravel when LARAVEL_API_BASE_URL is set
export async function POST(request: Request) {
  let rawBody: Record<string, unknown>;

  try {
    rawBody = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  // Honeypot trap: silently accept bot submissions without processing
  if (typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      id: "accepted",
      message: "Thank you. Your enquiry has been received.",
    });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token =
      typeof rawBody.turnstileToken === "string" ? rawBody.turnstileToken : "";
    if (!token || !(await verifyTurnstile(token, turnstileSecret))) {
      return NextResponse.json(
        { ok: false, message: "Bot verification failed. Please try again." },
        { status: 400 },
      );
    }
  }

  const validation = validateEnquiry(rawBody);
  if (!validation.valid) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        errors: validation.errors,
      },
      { status: 422 },
    );
  }

  const referenceId = `VEX-${Date.now().toString(36).toUpperCase()}`;
  const payload = validation.data;

  // Phase 12 hook: forward to Laravel backend if configured
  const laravelBase = process.env.LARAVEL_API_BASE_URL;
  if (laravelBase) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (process.env.LARAVEL_API_TOKEN) {
      headers.Authorization = `Bearer ${process.env.LARAVEL_API_TOKEN}`;
    }

    const upstream = await fetch(`${laravelBase.replace(/\/$/, "")}/api/v1/enquiries`, {
      method: "POST",
      headers,
      body: JSON.stringify({ ...payload, reference_id: referenceId }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { ok: false, message: "Unable to submit enquiry right now. Please try again." },
        { status: 502 },
      );
    }
  }

  // Email delivery via Resend if configured
  const resendKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  if (resendKey && recipient) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Vexora Enquiries <onboarding@resend.dev>",
        to: [recipient],
        reply_to: payload.email,
        subject: `New Enquiry (${referenceId}) from ${payload.name}`,
        text: [
          `Reference: ${referenceId}`,
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          `Company: ${payload.company ?? "N/A"}`,
          `Service: ${payload.service ?? "General"}`,
          `Budget: ${payload.budget ?? "Not specified"}`,
          "",
          payload.message,
        ].join("\n"),
      }),
    });
  } else if (!laravelBase) {
    console.info("[Vexora Enquiry]", { referenceId, ...payload });
  }

  return NextResponse.json({
    ok: true,
    id: referenceId,
    message: "Thank you! We received your enquiry and will reply within 1 business day.",
  });
}
