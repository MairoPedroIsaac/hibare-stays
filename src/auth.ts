import NextAuth, { type DefaultSession } from 'next-auth';
import Google from 'next-auth/providers/google';
import Credentials from 'next-auth/providers/credentials';
import { db } from '@/lib/db';
import { checkPassword, normaliseEmail } from '@/lib/passwords';

declare module 'next-auth' {
  interface Session {
    user: { id: string; role: 'GUEST' | 'HOST' | 'ADMIN' } & DefaultSession['user'];
  }
}

/** True once AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are filled in .env. */
export const googleReady = !!(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);

// Visitors sign in with Google or with an email and password. The session lives in a signed
// cookie (no database lookup per page), and each person is one row in the User table so their
// enquiries and bookings can be linked to them.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google,
    Credentials({
      id: 'password',
      credentials: { email: {}, password: {} },
      async authorize(creds) {
        const email = normaliseEmail(creds?.email);
        const password = typeof creds?.password === 'string' ? creds.password : '';
        if (!email || !password) return null;
        const user = await db.user.findUnique({ where: { email }, select: { id: true, email: true, name: true, image: true, passwordHash: true } });
        if (!user || !(await checkPassword(password, user.passwordHash))) return null;
        return { id: user.id, email: user.email, name: user.name, image: user.image };
      },
    }),
  ],
  pages: { signIn: '/signin', error: '/signin' },
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 * 90 },
  trustHost: true,
  callbacks: {
    signIn({ user, account, profile }) {
      if (account?.provider === 'google') return !!user.email && profile?.email_verified !== false;
      return !!user.email;
    },
    async jwt({ token, user, account }) {
      if (user?.email && account?.provider === 'google') {
        const email = user.email.toLowerCase();
        const existing = await db.user.findUnique({ where: { email }, select: { emailVerified: true } });
        const row = await db.user.upsert({
          where: { email },
          // Google proves the person owns this email. If someone had made a password account
          // with this email without proving it, that password is removed so only the owner gets in.
          update: { name: user.name ?? undefined, image: user.image ?? undefined, emailVerified: new Date(), ...(existing && !existing.emailVerified ? { passwordHash: null } : {}) },
          create: { email, name: user.name, image: user.image, emailVerified: new Date() },
          select: { id: true, role: true },
        });
        token.uid = row.id;
        token.role = row.role;
      } else if (user?.id) {
        const row = await db.user.findUnique({ where: { id: user.id }, select: { id: true, role: true } });
        token.uid = row?.id;
        token.role = row?.role;
      }
      return token;
    },
    session({ session, token }) {
      session.user.id = String(token.uid ?? '');
      session.user.role = (token.role as Session['user']['role']) ?? 'GUEST';
      return session;
    },
  },
});

type Session = import('next-auth').Session;

/** The signed-in visitor's id, or null. Safe to call anywhere on the server. */
export async function currentUserId(): Promise<string | null> {
  try {
    const s = await auth();
    return s?.user?.id || null;
  } catch {
    return null;
  }
}
