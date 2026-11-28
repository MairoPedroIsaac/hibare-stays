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

/** Sign-in pages use a slim bar (logo + back to site) instead of the full site menu. */
export function AuthPage({ children }: { children: ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: '#162A1E', color: '#F5EADC' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, maxWidth: 1080, margin: '0 auto', padding: '10px clamp(16px,4vw,48px)', boxSizing: 'border-box', minHeight: 60 }}>
          <Link href="/" aria-label="Hibare home" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: 30, width: 'auto', display: 'block' }} />
            <img src="/assets/e91e2eacb72890bf23bee965fe51afa4.png" alt="" style={{ height: 12, width: 'auto', display: 'block' }} />
          </Link>
          <Link href="/" style={{ color: '#F5EADC', fontSize: 14, fontWeight: 700, textUnderlineOffset: 4 }}>&larr; Back to site</Link>
        </div>
      </header>
      <div style={{ flex: 1, width: '100%', maxWidth: 460, margin: '0 auto', padding: 'clamp(48px,9vw,96px) clamp(16px,4vw,32px)', boxSizing: 'border-box' }}>{children}</div>
    </div>
  );
}

// Only send people back to a page on this site.
export const safeNext = (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') ? v : '/account');
