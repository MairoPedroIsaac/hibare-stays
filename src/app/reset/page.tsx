import { Suspense } from 'react';
import { connection } from 'next/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import AuthShell, { AuthPage } from '@/components/auth/AuthShell';
import { ResetForm } from '@/components/auth/AuthForms';

export const metadata: Metadata = { title: 'Set a new password', robots: { index: false } };

export default function ResetPage({ searchParams }: PageProps<'/reset'>) {
  return (
    <AuthPage>
      <Suspense fallback={null}>
        <Reset searchParams={searchParams} />
      </Suspense>
    </AuthPage>
  );
}

async function Reset({ searchParams }: { searchParams: PageProps<'/reset'>['searchParams'] }) {
  await connection(); // per-visitor page: render at request time
  const sp = await searchParams;
  const email = typeof sp.email === 'string' ? sp.email : '';
  const token = typeof sp.token === 'string' ? sp.token : '';
  if (!email || !token) {
    return (
      <AuthShell title="This link isn't complete." intro="Please open the link from your email again, or ask for a new one." legal={false}>
        <Link href="/forgot" style={{ color: '#162A1E', fontWeight: 700 }}>Send me a new link</Link>
      </AuthShell>
    );
  }
  return (
    <AuthShell title="Set a new password." intro={<>For <strong style={{ color: '#162A1E' }}>{email}</strong></>} legal={false}>
      <ResetForm email={email} token={token} />
    </AuthShell>
  );
}
