import NextAuth, { type DefaultSession } from 'next-auth';
import Google from 'next-auth/providers/google';
import { db } from '@/lib/db';

declare module 'next-auth' {
  interface Session {
    user: { id: string; role: 'GUEST' | 'HOST' | 'ADMIN' } & DefaultSession['user'];
  }
}

/** True once AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET are filled in .env. */
export const googleReady = !!(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);

// Visitors sign in with Google. The session lives in a signed cookie (no database lookup per page),
// and each person is saved once in the User table so their enquiries and bookings can be linked to them.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  pages: { signIn: '/signin', error: '/signin' },
  session: { strategy: 'jwt', maxAge: 60 * 60 * 24 * 90 },
  trustHost: true,
  callbacks: {
    signIn({ user, profile }) {
      return !!user.email && profile?.email_verified !== false;
    },
    async jwt({ token, user }) {
      if (user?.email) {
        const row = await db.user.upsert({
          where: { email: user.email },
          update: { name: user.name ?? undefined, image: user.image ?? undefined },
          create: { email: user.email, name: user.name, image: user.image, emailVerified: new Date() },
          select: { id: true, role: true },
        });
        token.uid = row.id;
        token.role = row.role;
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
