import 'server-only';
import nodemailer from 'nodemailer';

// Free email sending through a Gmail account with an "app password".
// Gmail allows about 500 emails a day, which is plenty for password resets.
const user = () => process.env.EMAIL_USER?.trim() ?? '';
const pass = () => process.env.EMAIL_APP_PASSWORD?.replace(/\s+/g, '') ?? '';

export const mailReady = () => !!(user() && pass());

export async function sendMail({ to, subject, text, html }: { to: string; subject: string; text: string; html: string }) {
  const transport = nodemailer.createTransport({ service: 'gmail', auth: { user: user(), pass: pass() } });
  await transport.sendMail({ from: `Hibare <${user()}>`, to, subject, text, html });
}
