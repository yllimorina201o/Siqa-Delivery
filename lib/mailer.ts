import nodemailer from "nodemailer";

const EMAIL_USER = process.env.EMAIL_USER!;
const EMAIL_PASS = procesfs.env.EMAIL_PASS!;

export async function sendMail({ to, subject, html }: any) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });

  return transporter.sendMail({
    from: `"Siqa Delivery" <${EMAIL_USER}>`,
    to,
    subject,
    html,
  });
}
