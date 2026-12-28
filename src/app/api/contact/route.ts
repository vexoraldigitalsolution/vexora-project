import { NextResponse } from "next/server";
import { processEnquiry } from "@/lib/contact-handler";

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

  const result = await processEnquiry(rawBody);
  return NextResponse.json(result.body, { status: result.status });
}
