import { NextResponse } from "next/server";

// Phase 8: Contact Form & Enquiry API Endpoint
// Phase 12: Will forward validated enquiries to the Laravel Backend API
export async function POST() {
  return NextResponse.json(
    { ok: false, message: "Enquiry endpoint not yet implemented (Phase 8)." },
    { status: 501 },
  );
}
