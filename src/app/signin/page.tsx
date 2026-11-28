import { Suspense } from 'react';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { auth, googleReady } from '@/auth';
import { signInWithGoogle } from './actions';
import AuthShell, { AuthPage, safeNext } from '@/components/auth/AuthShell';
import { PasswordSignInForm } from '@/components/auth/AuthForms';

export const metadata: Metadata = { title: 'Sign in', robots: { index: false } };

export default function SignInPage({ searchParams }: PageProps<'/signin'>) {
  return (
    <AuthPage>
      <Suspense fallback={null}>
        <SignIn searchParams={searchParams} />
      </Suspense>
    </AuthPage>
  );
}

async function SignIn({ searchParams }: { searchParams: PageProps<'/signin'>['searchParams'] }) {
  await connection(); // per-visitor page: render at request time
  const sp = await searchParams;
  const next = safeNext(sp.next ?? sp.callbackUrl);
  if ((await auth())?.user) redirect(next);

  return (
    <AuthShell title="Sign in to Hibare." intro="Keep track of your enquiries, moves and listings in one place.">
      {googleReady && (
        <>
          <form action={signInWithGoogle}>
            <input type="hidden" name="next" value={next} />
            <button type="submit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, width: '100%', minHeight: 54, borderRadius: 999, border: '1.5px solid #162A1E', background: '#FFFCF6', color: '#162A1E', font: 'inherit', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>
              <GoogleMark />
              Continue with Google
            </button>
          </form>
          <div aria-hidden="true" style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '22px 0', color: '#8B8F86', fontSize: 13, fontWeight: 600 }}>
            <span style={{ flex: 1, height: 1, background: '#E3D8C3' }} />or with your email<span style={{ flex: 1, height: 1, background: '#E3D8C3' }} />
          </div>
        </>
      )}
      <PasswordSignInForm next={next} />
      {sp.error && <p role="alert" style={{ margin: '16px 0 0', fontSize: 14, fontWeight: 600, color: '#9A3B24' }}>That sign-in didn&apos;t go through. Please try again.</p>}
    </AuthShell>
  );
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}
