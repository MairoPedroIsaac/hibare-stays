import Link from 'next/link';
import type { ReactNode } from 'react';

/** Shared layout for sign in, sign up and password pages. */
export default function AuthShell({ title, intro, children, legal = true }: { title: string; intro: ReactNode; children: ReactNode; legal?: boolean }) {
  return (
    <>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 'clamp(42px,6vw,60px)', lineHeight: 0.98, fontWeight: 600, color: '#162A1E' }}>{title}</h1>
      <p style={{ margin: '14px 0 30px', fontSize: 17, color: '#5B6258' }}>{intro}</p>
      {children}
      {legal && (
        <p style={{ margin: '28px 0 0', fontSize: 13, color: '#8B8F86' }}>
          By continuing you agree to our <Link href="/terms" style={{ color: '#162A1E' }}>Terms</Link> and <Link href="/privacy" style={{ color: '#162A1E' }}>Privacy Policy</Link>.
        </p>
      )}
    </>
  );
}

export function AuthPage({ children }: { children: ReactNode }) {
  return <div style={{ maxWidth: 460, margin: '0 auto', padding: 'clamp(48px,9vw,104px) clamp(16px,4vw,32px)', boxSizing: 'border-box', minHeight: '60vh' }}>{children}</div>;
}

// Only send people back to a page on this site.
export const safeNext = (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') ? v : '/account');
