import { validateEnquiry } from "./validators.ts";

export interface ContactHandlerResult {
  status: number;
  body: {
    ok: boolean;
    id?: string;
    message: string;
    errors?: Record<string, string>;
  };
}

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

/** Core enquiry processing logic shared by the API route and integration tests. */
export async function processEnquiry(
  rawBody: Record<string, unknown>,
): Promise<ContactHandlerResult> {
  // Honeypot trap: silently accept bot submissions without processing
  if (typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
    return {
      status: 200,
      body: {
        ok: true,
        id: "accepted",
        message: "Thank you. Your enquiry has been received.",
      },
    };
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token =
      typeof rawBody.turnstileToken === "string" ? rawBody.turnstileToken : "";
    if (!token || !(await verifyTurnstile(token, turnstileSecret))) {
      return {
        status: 400,
        body: {
          ok: false,
          message: "Bot verification failed. Please try again.",
        },
      };
    }
  }

  const validation = validateEnquiry(rawBody);
  if (!validation.valid) {
    return {
      status: 422,
      body: {
        ok: false,
        message: "Please check the highlighted fields.",
        errors: validation.errors as Record<string, string>,
      },
    };
  }

  const referenceId = `VEX-${Date.now().toString(36).toUpperCase()}`;
  const payload = validation.data;

  const laravelBase = process.env.LARAVEL_API_BASE_URL;
  if (laravelBase) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (process.env.LARAVEL_API_TOKEN) {
      headers.Authorization = `Bearer ${process.env.LARAVEL_API_TOKEN}`;
    }

    const upstream = await fetch(
      `${laravelBase.replace(/\/$/, "")}/api/v1/enquiries`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({ ...payload, reference_id: referenceId }),
      },
    );

    if (!upstream.ok) {
      return {
        status: 502,
        body: {
          ok: false,
          message: "Unable to submit enquiry right now. Please try again.",
        },
      };
    }
  }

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

  return {
    status: 200,
    body: {
      ok: true,
      id: referenceId,
      message:
        "Thank you! We received your enquiry and will reply within 1 business day.",
    },
  };
}
