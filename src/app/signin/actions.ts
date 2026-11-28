'use server';

import { AuthError } from 'next-auth';
import { signIn } from '@/auth';
import { db } from '@/lib/db';
import { mailReady, sendMail } from '@/lib/mail';
import { hashPassword, hashToken, looksLikeEmail, MIN_PASSWORD, newResetToken, normaliseEmail } from '@/lib/passwords';

// Only send people back to a page on this site.
const safeNext = (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') ? v : '/account');

/** Starts Google sign-in, then comes back to the page the person was on. */
export async function signInWithGoogle(form: FormData) {
  await signIn('google', { redirectTo: safeNext(form.get('next')) });
}

/** Email + password sign-in. Returns an error message, or redirects on success. */
export async function signInWithPassword(_prev: string, form: FormData): Promise<string> {
  const email = normaliseEmail(form.get('email'));
  const password = String(form.get('password') ?? '');
  if (!email || !password) return 'Please enter your email and password.';
  try {
    await signIn('password', { email, password, redirectTo: safeNext(form.get('next')) });
    return '';
  } catch (err) {
    if (err instanceof AuthError) {
      const u = await db.user.findUnique({ where: { email }, select: { passwordHash: true } });
      if (u && !u.passwordHash) return 'This email signs in with Google. Use "Continue with Google", or set a password with "Forgot password?".';
      return 'That email and password don’t match.';
    }
    throw err; // the success redirect
  }
}

/** Creates an email + password account, then signs the person in. */
export async function signUp(_prev: string, form: FormData): Promise<string> {
  const name = String(form.get('name') ?? '').trim().slice(0, 120);
  const email = normaliseEmail(form.get('email'));
  const password = String(form.get('password') ?? '');
  if (!name) return 'Please add your name.';
  if (!looksLikeEmail(email)) return 'Please check your email address.';
  if (password.length < MIN_PASSWORD) return `Your password needs at least ${MIN_PASSWORD} characters.`;
  if (password.length > 200) return 'That password is too long.';

  const existing = await db.user.findUnique({ where: { email }, select: { passwordHash: true } });
  if (existing) {
    return existing.passwordHash
      ? 'There’s already an account with this email. Sign in instead.'
      : 'This email already signs in with Google. Use "Continue with Google" on the sign-in page.';
  }
  await db.user.create({ data: { name, email, passwordHash: await hashPassword(password) } });

  try {
    await signIn('password', { email, password, redirectTo: safeNext(form.get('next')) });
    return '';
  } catch (err) {
    if (err instanceof AuthError) return 'Your account is ready. Please sign in.';
    throw err;
  }
}

const RESET_MINUTES = 60;

/** Emails a reset link. Always answers the same way, so nobody can test which emails have accounts. */
export async function requestReset(_prev: string, form: FormData): Promise<string> {
  const email = normaliseEmail(form.get('email'));
  if (!looksLikeEmail(email)) return 'error:Please check your email address.';
  if (!mailReady()) return 'error:Password reset by email isn’t switched on yet. Please message us on WhatsApp or email Hibarestays@gmail.com.';

  const user = await db.user.findUnique({ where: { email }, select: { name: true } });
  if (user) {
    const { token, hash } = newResetToken();
    const identifier = 'reset:' + email;
    await db.verificationToken.deleteMany({ where: { identifier } });
    await db.verificationToken.create({ data: { identifier, token: hash, expires: new Date(Date.now() + RESET_MINUTES * 60_000) } });
    const base = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000';
    const link = `${base}/reset?email=${encodeURIComponent(email)}&token=${token}`;
    const hello = user.name ? `Hello ${user.name.split(' ')[0]},` : 'Hello,';
    try {
      await sendMail({
        to: email,
        subject: 'Set your Hibare password',
        text: `${hello}\n\nUse this link to set a new password for Hibare. It works for ${RESET_MINUTES} minutes:\n${link}\n\nIf you didn't ask for this, you can ignore this email.\n\nHibare`,
        html: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#17211A"><p>${hello}</p><p>Use the button below to set a new password for Hibare. It works for ${RESET_MINUTES} minutes.</p><p><a href="${link}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:#162A1E;color:#FFFCF6;text-decoration:none;font-weight:700">Set my password</a></p><p style="color:#5B6258;font-size:14px">If you didn't ask for this, you can ignore this email.</p><p>Hibare</p></div>`,
      });
    } catch (err) {
      console.error('reset email failed', err);
      return 'error:We couldn’t send the email just now. Please try again in a moment.';
    }
  }
  return 'ok:If there’s a Hibare account for that email, a link to set your password is on its way. Check your inbox and spam folder.';
}

/** Sets a new password from a reset link, then signs the person in. */
export async function resetPassword(_prev: string, form: FormData): Promise<string> {
  const email = normaliseEmail(form.get('email'));
  const token = String(form.get('token') ?? '');
  const password = String(form.get('password') ?? '');
  if (password.length < MIN_PASSWORD) return `Your password needs at least ${MIN_PASSWORD} characters.`;
  if (password.length > 200) return 'That password is too long.';

  const identifier = 'reset:' + email;
  const row = await db.verificationToken.findUnique({ where: { identifier_token: { identifier, token: hashToken(token) } } });
  if (!row || row.expires < new Date()) return 'This link has expired or was already used. Please ask for a new one.';

  await db.$transaction([
    db.verificationToken.deleteMany({ where: { identifier } }),
    // The link reached their inbox, so the email is proven too.
    db.user.update({ where: { email }, data: { passwordHash: await hashPassword(password), emailVerified: new Date() } }),
  ]);

  try {
    await signIn('password', { email, password, redirectTo: '/account' });
    return '';
  } catch (err) {
    if (err instanceof AuthError) return 'Your password is set. Please sign in.';
    throw err;
  }
}
