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

  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const company = str(body.company, 100);
  const budget = str(body.budget, 50);
  const message = str(body.message, 5000);
  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === "string").slice(0, 10)
    : [];

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 10)
    return NextResponse.json({ error: "Please tell us a bit more about your project." }, { status: 400 });

  // TODO: deliver the enquiry (e.g. Resend, SendGrid, or a CRM webhook).
  // Until then, submissions are only acknowledged; nothing is stored or sent.
  void { name, email, company, budget, message, services };
  console.info(`[contact] new enquiry received (${services.length} services selected)`);

  return NextResponse.json({ ok: true });
}
