import type { ReactNode } from 'react';

/** Shared layout for the Privacy Policy and Terms: a readable single column with numbered sections. */
export default function LegalPage({ kicker, title, updated, intro, sections }: {
  kicker: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <article style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(48px,8vw,96px) clamp(16px,4vw,48px) clamp(64px,9vw,112px)', boxSizing: 'border-box', color: '#2E3A31' }}>
      <p style={{ margin: '0 0 12px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A2F' }}>{kicker}</p>
      <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 'clamp(44px,7vw,72px)', lineHeight: 0.96, fontWeight: 600, color: '#162A1E' }}>{title}</h1>
      <p style={{ margin: '14px 0 0', fontSize: 14, color: '#8B8F86' }}>Last updated {updated}</p>
      <div style={{ margin: '28px 0 0', fontSize: 18, lineHeight: 1.6 }}>{intro}</div>
      <ol style={{ listStyle: 'none', margin: '40px 0 0', padding: 0, counterReset: 'sec' }}>
        {sections.map((s, i) => (
          <li key={s.heading} style={{ padding: '28px 0', borderTop: '1px solid #E3D8C3', display: 'flex', gap: 'clamp(14px,3vw,28px)' }}>
            <span aria-hidden="true" style={{ flex: '0 0 auto', width: 28, fontFamily: 'var(--font-serif)', fontSize: 22, fontWeight: 600, color: '#C8A96B', lineHeight: 1.2 }}>{String(i + 1).padStart(2, '0')}</span>
            <div style={{ flex: '1 1 auto', minWidth: 0 }}>
              <h2 style={{ margin: '0 0 10px', fontFamily: 'var(--font-serif)', fontSize: 28, lineHeight: 1.1, fontWeight: 600, color: '#162A1E' }}>{s.heading}</h2>
              <div className="legal-body" style={{ fontSize: 16, lineHeight: 1.65 }}>{s.body}</div>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
