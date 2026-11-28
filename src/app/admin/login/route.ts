import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE, adminToken, passwordMatches } from '@/lib/admin';

// A plain form POST followed by a redirect: the most reliable way to log in,
// and the pattern Chrome watches for when it offers to save a password.
export async function POST(req: NextRequest) {
  const form = await req.formData();
  const typed = String(form.get('password') ?? '');
  const ok = !!process.env.ADMIN_PASSWORD && passwordMatches(typed);
  const remember = form.get('remember') === '1';

  const res = NextResponse.redirect(new URL(ok ? '/admin' : '/admin?error=1', req.url), 303);
  if (ok) {
    res.cookies.set(ADMIN_COOKIE, adminToken(), {
      httpOnly: true,
      sameSite: 'lax',
      secure: req.nextUrl.protocol === 'https:',
      path: '/',
      // "Remember me": stay logged in for a year. Otherwise the login ends when the browser closes.
      ...(remember ? { maxAge: 60 * 60 * 24 * 365 } : {}),
    });
  }
  return res;
}
