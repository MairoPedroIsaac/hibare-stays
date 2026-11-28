import 'server-only';
import { createHash, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

// Simple password gate for /admin until proper sign-in (Auth.js) is added.
// The cookie holds a hash of the password, so changing ADMIN_PASSWORD in .env signs everyone out.
export const ADMIN_COOKIE = 'hibare_admin';

export function adminToken(password = process.env.ADMIN_PASSWORD ?? ''): string {
  return createHash('sha256').update('hibare-admin:' + password).digest('hex');
}

export function passwordMatches(typed: string): boolean {
  const real = process.env.ADMIN_PASSWORD;
  if (!real) return false;
  const a = Buffer.from(adminToken(typed));
  const b = Buffer.from(adminToken(real));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function isAdmin(): Promise<boolean> {
  if (!process.env.ADMIN_PASSWORD) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  return !!value && value === adminToken();
}

/** Call first in every admin action. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Not signed in to admin');
}
