import Link from 'next/link';
import type { CSSProperties } from 'react';

const footLink: CSSProperties = { minHeight: 44, display: 'inline-flex', alignItems: 'center', padding: 0, color: '#F5EADC', fontSize: 15, fontWeight: 600 };

const LINKS = [
  { href: '/stays', label: 'Stays' },
  { href: '/movers', label: 'Movers' },
  { href: '/muse', label: 'Muse Network' },
  { href: '/about', label: 'About Hibare' },
  { href: '/list-property', label: 'List a Property' },
];

export default function SiteFooter() {
  return (
    <footer style={{ background: '#162A1E', color: '#F5EADC' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(36px,5vw,56px) clamp(16px,4vw,48px) 32px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', gap: '32px 48px' }}>
        <div style={{ flex: '1 1 240px' }}>
          <img src="/assets/f48dc3524e36bf4963bbd191f157e5ed.png" alt="Hibare — more than stays. It's a lifestyle." style={{ width: 'min(100%,240px)', height: 'auto', display: 'block' }} />
        </div>
        <nav aria-label="Footer" style={{ flex: '1 1 160px', display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'flex-start' }}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} style={footLink}>{l.label}</Link>
          ))}
        </nav>
        <div style={{ flex: '1 1 240px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <p style={{ margin: '0 0 4px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#C8A96B' }}>GET IN TOUCH</p>
          <a href="https://www.instagram.com/hibare_stays/" target="_blank" rel="noopener" style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center', fontSize: 16, fontWeight: 600, color: '#F5EADC' }}>Instagram &amp; TikTok: Hibare_stays</a>
          <a href="mailto:Hibarestays@gmail.com" style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center', fontSize: 16, fontWeight: 600, color: '#F5EADC', textDecoration: 'underline' }}>Hibarestays@gmail.com</a>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #2A4434' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '8px clamp(16px,4vw,48px)', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0 24px', fontSize: 13, color: '#C9BFA8' }}>
          <p style={{ margin: 0, padding: '8px 0' }}>Hibare · Kigali living, thoughtfully curated.</p>
          <span style={{ display: 'flex', gap: 20 }}>
            <Link href="/privacy" style={{ ...footLink, fontSize: 13, color: '#C9BFA8' }}>Privacy Policy</Link>
            <Link href="/terms" style={{ ...footLink, fontSize: 13, color: '#C9BFA8' }}>Terms of Use</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
