import { NextResponse } from "next/server";

function isValidEmail(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < 2)
      return NextResponse.json({ error: "Please provide your name." }, { status: 400 });
    if (!isValidEmail(email))
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    if (message.length < 10)
      return NextResponse.json(
        { error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    if (message.length > 2000)
      return NextResponse.json(
        { error: "Message must be under 2000 characters." },
        { status: 400 }
      );

    // Log server-side. To actually email: wire RESEND_API_KEY / SMTP here.
    console.log("[contact]", { name, email, len: message.length, at: new Date().toISOString() });

    return NextResponse.json({
      ok: true,
      message: `Thanks ${name} — message received. I usually reply within 48h at the listed email.`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }
}
