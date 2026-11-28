import { Suspense } from 'react';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth, googleReady } from '@/auth';
import AuthShell, { AuthPage, safeNext } from '@/components/auth/AuthShell';
import { SignUpForm } from '@/components/auth/AuthForms';

export const metadata: Metadata = { title: 'Create an account', robots: { index: false } };

export default function SignUpPage({ searchParams }: PageProps<'/signup'>) {
  return (
    <AuthPage>
      <Suspense fallback={null}>
        <SignUp searchParams={searchParams} />
      </Suspense>
    </AuthPage>
  );
}

async function SignUp({ searchParams }: { searchParams: PageProps<'/signup'>['searchParams'] }) {
  await connection(); // per-visitor page: render at request time
  const next = safeNext((await searchParams).next);
  if ((await auth())?.user) redirect(next);
  return (
    <AuthShell
      title="Create your account."
      intro={<>One place for your enquiries, moves and listings.{googleReady && <> Have Gmail? <Link href={`/signin?next=${encodeURIComponent(next)}`} style={{ color: '#162A1E', fontWeight: 700 }}>Continue with Google</Link> instead.</>}</>}
    >
      <SignUpForm next={next} />
    </AuthShell>
  );
}
