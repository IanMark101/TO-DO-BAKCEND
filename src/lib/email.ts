import nodemailer from "nodemailer";
import { ENV } from "@/config/env";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "sandbox.smtp.mailtrap.io",
  port: parseInt(process.env.SMTP_PORT || "2525"),
  secure: parseInt(process.env.SMTP_PORT || "2525") === 465,
  auth: {
    user: process.env.SMTP_USER || "test",
    pass: process.env.SMTP_PASS || "test",
  },
});

export const sendVerificationEmail = async (to: string, token: string) => {
  const verificationUrl = `${ENV.FRONTEND_URL}/verify-email?token=${token}`;

  await transporter.sendMail({
    from: '"Todo API" <no-reply@todoapi.com>',
    to,
    subject: "Verify your Email",
    html: `
      <h2>Welcome to Todo API!</h2>
      <p>Please click the link below to verify your email address:</p>
      <a href="${verificationUrl}">${verificationUrl}</a>
    `,
  });
};
