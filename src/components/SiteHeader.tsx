'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import AccountLink from '@/components/AccountLink';

const NAV = [
  { href: '/stays', label: 'Stays' },
  { href: '/movers', label: 'Movers' },
  { href: '/muse', label: 'Muse Network' },
  { href: '/about', label: 'About' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  // A listing detail page (/stays/[id]) keeps "Stays" highlighted.
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + '/');

  // Close the phone menu when the page changes.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock page scrolling while the phone menu is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 30, background: '#162A1E', color: '#F5EADC', boxShadow: '0 2px 16px rgba(15,30,21,0.25)' }}>
      <div className="hb-bar">
        <Link href="/" aria-label="Hibare home" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 44, padding: 0 }}>
          <img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: 34, width: 'auto', display: 'block' }} />
          <img src="/assets/e91e2eacb72890bf23bee965fe51afa4.png" alt="" style={{ height: 13, width: 'auto', display: 'block' }} />
        </Link>

        {/* Wide screens: links in the middle, account and List a Property on the right. */}
        <nav className="hb-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} className="navlink" href={n.href} aria-current={isCurrent(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <span className="hb-cta">
          <AccountLink />
          <Link className="btn-gold" href="/list-property">List a Property</Link>
        </span>

        {/* Phones: one menu button. */}
        <button type="button" className="hb-menu-btn" aria-expanded={open} aria-controls="hb-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span className="hb-burger" data-open={open ? 'true' : undefined} aria-hidden="true"><i /><i /><i /></span>
          <span style={{ fontSize: 14, fontWeight: 700 }}>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <div id="hb-menu" className="hb-menu" data-open={open ? 'true' : undefined} hidden={!open}>
        <nav aria-label="Menu" style={{ display: 'flex', flexDirection: 'column' }}>
          {NAV.map((n, i) => (
            <Link key={n.href} href={n.href} className="hb-menu-link" aria-current={isCurrent(n.href) ? 'page' : undefined} style={{ animationDelay: `${40 + i * 40}ms` }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hb-menu-actions">
          <Link className="btn-gold" href="/list-property" style={{ width: '100%', boxSizing: 'border-box', minHeight: 52, fontSize: 16 }}>List a Property</Link>
          <div style={{ display: 'flex', justifyContent: 'center' }}><AccountLink /></div>
        </div>
      </div>
    </header>
  );
}
