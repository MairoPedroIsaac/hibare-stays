import Link from 'next/link';

/** Slim top bar for the admin pages: logo, a way back to the site and, when logged in, Log out. */
export default function AdminBar({ loggedIn }: { loggedIn: boolean }) {
  const linkStyle = { color: '#F5EADC', fontSize: 14, fontWeight: 700, textUnderlineOffset: 4 } as const;
  return (
    <header style={{ background: '#162A1E', color: '#F5EADC' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, maxWidth: 1080, margin: '0 auto', padding: '10px clamp(16px,4vw,48px)', boxSizing: 'border-box', minHeight: 60 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
          <img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: 30, width: 'auto', display: 'block' }} />
          <img src="/assets/e91e2eacb72890bf23bee965fe51afa4.png" alt="Hibare" style={{ height: 12, width: 'auto', display: 'block' }} />
          <span style={{ marginLeft: 6, paddingLeft: 12, borderLeft: '1px solid rgba(245,234,220,0.3)', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#C8A96B' }}>ADMIN</span>
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 22 }}>
          <Link href="/" style={linkStyle}>View site</Link>
          {loggedIn && (
            <form method="post" action="/admin/logout">
              <button type="submit" style={{ minHeight: 36, padding: '0 16px', borderRadius: 999, border: '1.5px solid #C8A96B', background: 'transparent', color: '#F5EADC', font: 'inherit', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Log out</button>
            </form>
          )}
        </span>
      </div>
    </header>
  );
}
