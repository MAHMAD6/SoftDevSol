import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const company = str(body.company, 100);
  const budget = str(body.budget, 50);
  const message = str(body.message, 5000);
  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === "string").map((s) => s.slice(0, 50)).slice(0, 10)
    : [];

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 10)
    return NextResponse.json({ error: "Please tell us a bit more about your project." }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    // Email delivery not configured yet: acknowledge without sending.
    console.warn("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL not set; enquiry not delivered.");
    return NextResponse.json({ ok: true });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "-"}`,
    `Budget: ${budget || "-"}`,
    `Services: ${services.join(", ") || "-"}`,
    "",
    message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "SoftDevSol Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New project enquiry from ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] email provider error", res.status);
    return NextResponse.json(
      { error: "We couldn't send your message. Please email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
