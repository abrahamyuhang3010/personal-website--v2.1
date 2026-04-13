import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    company?: string;
    message?: string;
  };

  const name = body.name?.trim();
  const email = body.email?.trim();
  const company = body.company?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, message: "Missing required fields." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json(
      { ok: false, message: "Validation failed." },
      { status: 400 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Form received.",
    receivedAt: new Date().toISOString(),
    preview: {
      name,
      email,
      company: company ?? "",
    },
  });
}
