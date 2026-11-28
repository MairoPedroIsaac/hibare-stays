'use client';

import { useState } from 'react';

const field = { minHeight: 48, border: '1px solid #D9CDB4', borderRadius: 10, padding: '0 14px', font: 'inherit', color: '#17211A', background: '#FFFCF6' } as const;
const label = { fontSize: 12, fontWeight: 700, letterSpacing: '0.04em', color: '#5B6258' } as const;

/** A plain HTML form that posts to /admin/login, so browsers treat it as a real login and offer to save it. */
export default function AdminSignIn({ wrongPassword }: { wrongPassword: boolean }) {
  const [sending, setSending] = useState(false);
  return (
    <div style={{ maxWidth: 440, margin: '0 auto', padding: 'clamp(56px,10vw,120px) clamp(16px,4vw,32px)', boxSizing: 'border-box' }}>
      <p style={{ margin: '0 0 10px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A2F' }}>HIBARE TEAM</p>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 'clamp(40px,6vw,56px)', lineHeight: 0.98, fontWeight: 600, color: '#162A1E' }}>The back office.</h1>
      <p style={{ margin: '14px 0 28px', color: '#5B6258' }}>Enquiries, moves and new listings, all in one place.</p>
      <form method="post" action="/admin/login" onSubmit={() => setSending(true)} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <label htmlFor="admin-user" style={label}>Username</label>
        <input id="admin-user" name="username" type="text" autoComplete="username" defaultValue="admin" style={field} />
        <label htmlFor="admin-pw" style={label}>Password</label>
        <input id="admin-pw" name="password" type="password" autoComplete="current-password" required autoFocus style={field} />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, margin: '2px 0 4px', fontSize: 15, color: '#17211A', cursor: 'pointer' }}>
          <input type="checkbox" name="remember" value="1" defaultChecked style={{ width: 20, height: 20, accentColor: '#162A1E' }} />
          Remember me on this computer
        </label>
        <button type="submit" disabled={sending} style={{ minHeight: 50, borderRadius: 999, border: 0, background: '#162A1E', color: '#FFFCF6', font: 'inherit', fontSize: 15, fontWeight: 700, cursor: 'pointer', opacity: sending ? 0.7 : 1 }}>
          {sending ? 'Opening…' : 'Open the back office'}
        </button>
        {wrongPassword && <p role="alert" style={{ margin: 0, fontSize: 14, fontWeight: 600, color: '#9A3B24' }}>That password is not right. Copy it again from the ADMIN_PASSWORD line in .env.</p>}
      </form>
    </div>
  );
}
