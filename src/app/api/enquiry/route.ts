import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquiry";
import { rateLimit } from "@/lib/rateLimit";
import { site } from "@/content/site";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const key = process.env.RESEND_API_KEY;

  if (!to || !from || !key) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const aboutLabel =
    site.form.aboutOptions.find((option) => option.value === parsed.data.about)?.label ??
    parsed.data.about;
  const formatLabel =
    site.form.formatOptions.find((option) => option.value === parsed.data.format)?.label ??
    parsed.data.format;

  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: parsed.data.email,
      subject: `Enquiry from ${parsed.data.name}`,
      text: [
        `Name: ${parsed.data.name}`,
        `Email: ${parsed.data.email}`,
        `Phone: ${parsed.data.phone || "—"}`,
        `Enquiring about: ${aboutLabel}`,
        `Preferred format: ${formatLabel}`,
        "",
        "What brings you to therapy?",
        parsed.data.brings || "—",
        "",
        "Anything else",
        parsed.data.anythingElse || "—",
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
