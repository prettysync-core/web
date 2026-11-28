import { NextResponse } from "next/server";
import { z } from "zod";

import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Some fields need attention.",
        issues: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 422 },
    );
  }

  // A filled honeypot means a bot. Answer as if it worked and drop it.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  // TODO: deliver the enquiry. Pick one before launch:
  //   - send an email (for example with Resend or Postmark) to the team inbox
  //   - or write it to a CRM or database
  // Keep the API key in an environment variable, never in this file.
  // Until then, enquiries are only logged on the server and are NOT delivered.
  console.info("[contact] new enquiry", {
    name: parsed.data.name,
    company: parsed.data.company,
    email: parsed.data.email,
  });

  return NextResponse.json({ ok: true });
}
