import { Suspense, type ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth, signOut } from '@/auth';
import { db } from '@/lib/db';

export const metadata: Metadata = { title: 'My account', robots: { index: false } };

const INK = '#162A1E';
const MUTED = '#5B6258';
const LINE = '#E3D8C3';
const REQUEST: Record<string, string> = { NEW: 'Sent, waiting for a reply', CONTACTED: 'We replied', CONFIRMED: 'Confirmed', CLOSED: 'Closed' };
const LISTING: Record<string, string> = { NEW: 'Sent, waiting for review', REVIEWED: 'Being checked', PUBLISHED: 'Live on Stays', REJECTED: 'Not taken on' };
const VEHICLES: Record<string, string> = { TRICYCLE: 'Tricycle', VAN: 'Van', TRUCK: 'Big van' };
const day = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function AccountPage() {
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: 'clamp(40px,7vw,88px) clamp(16px,4vw,48px) clamp(64px,8vw,104px)', boxSizing: 'border-box', minHeight: '60vh' }}>
      <Suspense fallback={<div aria-busy="true" style={{ minHeight: 300 }} />}>
        <Account />
      </Suspense>
    </div>
  );
}

async function Account() {
  const session = await auth();
  if (!session?.user?.id) redirect('/signin?next=/account');
  const userId = session.user.id;

  const [enquiries, moves, listings] = await Promise.all([
    db.enquiry.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, include: { property: { select: { title: true, slug: true } } } }),
    db.moveBooking.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } }),
    db.submission.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, include: { property: { select: { slug: true } } } }),
  ]);

  async function leave() {
    'use server';
    await signOut({ redirectTo: '/' });
  }

  const first = session.user.name?.split(' ')[0];
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 'clamp(42px,6vw,60px)', lineHeight: 0.98, fontWeight: 600, color: INK }}>{first ? `Hello, ${first}.` : 'Your account.'}</h1>
          <p style={{ margin: '10px 0 0', color: MUTED }}>{session.user.email}</p>
        </div>
        <form action={leave}>
          <button type="submit" style={{ minHeight: 42, padding: '0 18px', borderRadius: 999, border: `1.5px solid ${INK}`, background: 'transparent', color: INK, font: 'inherit', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Sign out</button>
        </form>
      </div>

      <Section title="Your enquiries" empty={<>None yet. Find a space on <Link href="/stays" style={{ color: INK }}>Stays</Link> and send an enquiry.</>}>
        {enquiries.map((e) => (
          <Item key={e.id} status={REQUEST[e.status]} date={day(e.createdAt)}>
            {e.property ? <Link href={`/stays/${e.property.slug}`} style={{ color: INK }}>{e.property.title}</Link> : 'A listing'}
          </Item>
        ))}
      </Section>

      <Section title="Your moves" empty={<>None yet. Book one on <Link href="/movers" style={{ color: INK }}>Movers</Link>.</>}>
        {moves.map((m) => (
          <Item key={m.id} status={REQUEST[m.status]} date={day(m.createdAt)}>
            {m.fromArea} to {m.toArea} · {VEHICLES[m.vehicle]} · RWF {m.quoteRwf.toLocaleString('en-US')}
          </Item>
        ))}
      </Section>

      <Section title="Your listings" empty={<>None yet. Own a place? <Link href="/list-property" style={{ color: INK }}>List a Property</Link>.</>}>
        {listings.map((s) => {
          const name = s.title || `Your place in ${s.neighbourhood}`;
          return (
            <Item key={s.id} status={LISTING[s.status]} date={day(s.createdAt)}>
              {s.property ? <Link href={`/stays/${s.property.slug}`} style={{ color: INK }}>{name}</Link> : name}
            </Item>
          );
        })}
      </Section>
    </>
  );
}

function Section({ title, empty, children }: { title: string; empty: ReactNode; children: ReactNode[] }) {
  return (
    <section style={{ marginTop: 48 }}>
      <h2 style={{ margin: '0 0 6px', fontFamily: 'var(--font-serif)', fontSize: 30, fontWeight: 600, color: INK }}>{title}</h2>
      {children.length ? children : <p style={{ margin: '10px 0 0', color: MUTED }}>{empty}</p>}
    </section>
  );
}

function Item({ status, date, children }: { status: string; date: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '4px 20px', padding: '16px 0', borderBottom: `1px solid ${LINE}` }}>
      <span style={{ fontWeight: 700, color: '#17211A' }}>{children}</span>
      <span style={{ fontSize: 14, color: MUTED }}>{status} · {date}</span>
    </div>
  );
}
