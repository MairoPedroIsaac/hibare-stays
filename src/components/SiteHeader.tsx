'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AccountLink from '@/components/AccountLink';

const NAV = [
  { href: '/stays', label: 'Stays' },
  { href: '/movers', label: 'Movers' },
  { href: '/muse', label: 'Muse Network' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  // A listing detail page (/stays/[id]) keeps "Stays" highlighted.
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 30, background: '#162A1E', color: '#F5EADC', boxShadow: '0 2px 16px rgba(15,30,21,0.25)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '4px 32px', maxWidth: 1280, margin: '0 auto', padding: '10px clamp(16px,4vw,48px)', boxSizing: 'border-box' }}>
        <Link href="/" aria-label="Hibare home" style={{ order: 1, display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 44, padding: 0 }}>
          <img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: 36, width: 'auto', display: 'block' }} />
          <img src="/assets/e91e2eacb72890bf23bee965fe51afa4.png" alt="" style={{ height: 14, width: 'auto', display: 'block' }} />
        </Link>
        <nav className="hb-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} className="navlink" href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="hb-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <AccountLink />
          <Link className="btn-gold" href="/list-property">List a Property</Link>
        </span>
      </div>
    </header>
  );
}
