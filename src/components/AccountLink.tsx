'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

type Who = { name?: string | null; image?: string | null } | null;

/** "Sign in" in the header, or the visitor's first name once they're signed in. */
export default function AccountLink() {
  const pathname = usePathname();
  const [who, setWho] = useState<Who | undefined>(undefined);

  useEffect(() => {
    let live = true;
    fetch('/api/auth/session', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => { if (live) setWho(s?.user ?? null); })
      .catch(() => { if (live) setWho(null); });
    return () => { live = false; };
  }, [pathname]);

  const current = ['/account', '/signin', '/signup', '/forgot', '/reset'].includes(pathname) ? 'page' : undefined;
  if (who === undefined) return <span style={{ display: 'inline-block', minWidth: 72 }} />;
  if (!who) return <Link className="navlink" href={`/signin?next=${encodeURIComponent(pathname || '/')}`} aria-current={current}>Sign in</Link>;
  return (
    <Link className="navlink" href="/account" aria-current={current} style={{ gap: 8 }}>
      {who.image ? <img src={who.image} alt="" width={24} height={24} referrerPolicy="no-referrer" style={{ borderRadius: '50%' }} /> : null}
      {who.name?.split(' ')[0] || 'Account'}
    </Link>
  );
}
