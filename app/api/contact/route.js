import { NextResponse } from "next/server";

const emailPattern = /^\S+@\S+\.\S+$/;

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = String(data?.name ?? "").trim();
  const email = String(data?.email ?? "").trim();
  const message = String(data?.message ?? "").trim();

  if (name.length < 2 || !emailPattern.test(email) || message.length < 10) {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 422 });
  }

  // Hook up an email service here (Resend, Nodemailer, Formspree, etc.).
  // For the assignment the message is logged on the server.
  console.log("New NOVA enquiry:", { name, email, message });

  return NextResponse.json({ ok: true });
}
