import { NextResponse } from "next/server";
import { sendMail } from "@/lib/mailer";

export async function POST(req: Request) {
  const form = await req.formData();

  const name = form.get("name")?.toString();
  const email = form.get("email")?.toString();
  const message = form.get("message")?.toString();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  await sendMail({
    to: "yllimorina1982@gmail.com",
    subject: `Mesazh nga ${name}`,
    html: `<h2>Mesazh i ri</h2>
           <p><b>Emri:</b> ${name}</p>
           <p><b>Email:</b> ${email}</p>
           <p>${message}</p>`
  });

  return NextResponse.json({ success: true });
}
