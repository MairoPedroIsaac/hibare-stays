'use client';

import Link from 'next/link';
import { uploadPhotos } from '@/lib/uploadPhotos';
import { useFeedback } from '@/components/Feedback';
import { useRef, useState, useTransition, type CSSProperties, type ReactNode } from 'react';
import { addListingPhotos, makeCoverPhoto, publishSubmission, removeListingPhoto, setEnquiryStatus, setListingLive, setMoveStatus, setSubmissionStatus } from '@/app/admin/actions';

type Status = 'NEW' | 'CONTACTED' | 'CONFIRMED' | 'CLOSED';
type SubStatus = 'NEW' | 'REVIEWED' | 'PUBLISHED' | 'REJECTED';

export type AdminData = {
  enquiries: { id: string; name: string; phone: string; date: string | null; message: string | null; status: Status; createdAt: string; listing: { title: string; slug: string; place: string } | null }[];
  moves: { id: string; name: string; phone: string; vehicle: 'TRICYCLE' | 'VAN' | 'TRUCK'; from: string; to: string; km: number; manualKm: boolean; quoteRwf: number; date: string | null; status: Status; createdAt: string }[];
  submissions: { id: string; name: string; phone: string; title: string | null; type: string; place: string; beds: string; baths: string; stay: string; priceUsd: number; furnished: boolean; amenities: string[]; description: string | null; photoNames: string[]; photoUrls: string[]; status: SubStatus; slug: string | null; createdAt: string }[];
  listings: { id: string; slug: string; title: string; place: string; priceUsd: number; stay: string; live: boolean; photos: { id: string; url: string }[]; enquiries: number }[];
};

type Tab = 'enquiries' | 'moves' | 'submissions' | 'listings';

const INK = '#162A1E';
const MUTED = '#5B6258';
const LINE = '#E3D8C3';
const GOLD = '#C8A96B';

const STATUS_LABELS: Record<Status, string> = { NEW: 'New', CONTACTED: 'Replied', CONFIRMED: 'Confirmed', CLOSED: 'Closed' };
const VEHICLES = { TRICYCLE: 'Tricycle', VAN: 'Van', TRUCK: 'Big van (open back)' };
const STAYS: Record<string, string> = { SHORT: 'per night', MONTHLY: 'per month', LONG: 'per month, 12+ months' };

const rwf = (n: number) => 'RWF ' + n.toLocaleString('en-US');
const usd = (n: number) => '$' + n.toLocaleString('en-US');
const waLink = (phone: string, text: string) => {
  let d = phone.replace(/\D/g, '');
  if (d.startsWith('0')) d = '250' + d.slice(1); // local Rwandan number
  return 'https://wa.me/' + d + '?text=' + encodeURIComponent(text);
};
function ago(iso: string) {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return mins + ' min ago';
  const h = Math.round(mins / 60);
  if (h < 24) return h + (h === 1 ? ' hour ago' : ' hours ago');
  const d = Math.round(h / 24);
  if (d < 14) return d + (d === 1 ? ' day ago' : ' days ago');
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function AdminView({ data, uploadsOn }: { data: AdminData; uploadsOn: boolean }) {
  const [tab, setTab] = useState<Tab>('enquiries');
  const [showClosed, setShowClosed] = useState(false);

  const openEnq = data.enquiries.filter((e) => e.status !== 'CLOSED');
  const openMoves = data.moves.filter((m) => m.status !== 'CLOSED');
  const openSubs = data.submissions.filter((s) => s.status === 'NEW' || s.status === 'REVIEWED');

  const tabs: { key: Tab; label: string; fresh: number; total: number }[] = [
    { key: 'enquiries', label: 'Enquiries', fresh: data.enquiries.filter((e) => e.status === 'NEW').length, total: openEnq.length },
    { key: 'moves', label: 'Moves', fresh: data.moves.filter((m) => m.status === 'NEW').length, total: openMoves.length },
    { key: 'submissions', label: 'Listing requests', fresh: data.submissions.filter((s) => s.status === 'NEW').length, total: openSubs.length },
    { key: 'listings', label: 'Live on Stays', fresh: 0, total: data.listings.filter((l) => l.live).length },
  ];

  const enquiries = showClosed ? data.enquiries : openEnq;
  const moves = showClosed ? data.moves : openMoves;
  const submissions = showClosed ? data.submissions : openSubs;

  return (
    <div style={{ maxWidth: 1080, margin: '0 auto', padding: 'clamp(36px,6vw,72px) clamp(16px,4vw,48px) clamp(64px,8vw,104px)', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <p style={{ margin: '0 0 10px', fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#8A6A2F' }}>HIBARE TEAM</p>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 'clamp(42px,6vw,64px)', lineHeight: 0.96, fontWeight: 600, color: INK }}>The back office.</h1>
        </div>
      </div>

      <nav aria-label="Sections" style={{ display: 'flex', gap: 'clamp(18px,3vw,36px)', marginTop: 36, borderBottom: `1px solid ${LINE}`, overflowX: 'auto', overflowY: 'hidden' }}>
        {tabs.map((t) => {
          const on = tab === t.key;
          return (
            <button key={t.key} type="button" onClick={() => setTab(t.key)} aria-current={on ? 'page' : undefined} style={{ flex: '0 0 auto', background: 'none', border: 0, borderBottom: `3px solid ${on ? INK : 'transparent'}`, padding: '0 0 14px', marginBottom: -1, font: 'inherit', fontSize: 16, fontWeight: on ? 800 : 600, color: on ? INK : MUTED, cursor: 'pointer' }}>
              {t.label}
              {t.fresh > 0 ? <span style={{ marginLeft: 8, fontSize: 13, fontWeight: 800, color: '#8A6A2F' }}>{t.fresh} new</span> : <span style={{ marginLeft: 8, fontSize: 13, fontWeight: 600, color: '#9AA096' }}>{t.total}</span>}
            </button>
          );
        })}
      </nav>

      {tab !== 'listings' && (
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 18, fontSize: 14, color: MUTED, cursor: 'pointer' }}>
          <input type="checkbox" checked={showClosed} onChange={(e) => setShowClosed(e.target.checked)} style={{ width: 18, height: 18, accentColor: INK }} />
          Show finished ones too
        </label>
      )}

      <div style={{ marginTop: 8 }}>
        {tab === 'enquiries' && (enquiries.length ? enquiries.map((e) => (
          <Row key={e.id} fresh={e.status === 'NEW'}
            who={<Who name={e.name} phone={e.phone} wa={waLink(e.phone, `Hello ${e.name.split(' ')[0]}, this is Hibare about ${e.listing ? e.listing.title : 'your enquiry'}.`)} />}
            when={ago(e.createdAt)}
            control={<StatusPicker value={e.status} onChange={(s) => setEnquiryStatus(e.id, s)} />}>
            <p style={lead}>{e.listing ? <>About <Link href={`/stays/${e.listing.slug}`} style={link}>{e.listing.title}</Link>, {e.listing.place}</> : 'About a listing that is not on the site'}</p>
            {e.date && <p style={small}>Wants to move in or check in: {e.date}</p>}
            {e.message && <p style={quote}>{e.message}</p>}
          </Row>
        )) : <Empty>No enquiries waiting. New ones from listing pages land here.</Empty>)}

        {tab === 'moves' && (moves.length ? moves.map((m) => (
          <Row key={m.id} fresh={m.status === 'NEW'}
            who={<Who name={m.name} phone={m.phone} wa={waLink(m.phone, `Hello ${m.name.split(' ')[0]}, this is Hibare Movers about your move from ${m.from} to ${m.to}.`)} />}
            when={ago(m.createdAt)}
            control={<StatusPicker value={m.status} onChange={(s) => setMoveStatus(m.id, s)} />}>
            <p style={lead}>{m.from} to {m.to} <span style={{ color: MUTED, fontWeight: 500 }}>· {m.km} km{m.manualKm ? ' (typed by customer)' : ''}</span></p>
            <p style={small}>{VEHICLES[m.vehicle]} · quoted {rwf(m.quoteRwf)}{m.date ? ` · moving ${m.date}` : ' · no date given'}</p>
          </Row>
        )) : <Empty>No moves waiting. Bookings from the Movers page land here.</Empty>)}

        {tab === 'submissions' && (submissions.length ? submissions.map((s) => (
          <SubmissionRow key={s.id} s={s} />
        )) : <Empty>No listing requests waiting. Owners who use List a Property land here.</Empty>)}

        {tab === 'listings' && (data.listings.length ? data.listings.map((l) => (
          <ListingRow key={l.id} l={l} uploadsOn={uploadsOn} />
        )) : <Empty>Nothing on Stays yet.</Empty>)}
      </div>
    </div>
  );
}

const lead: CSSProperties = { margin: 0, fontSize: 16, fontWeight: 700, color: '#17211A' };
const small: CSSProperties = { margin: '4px 0 0', fontSize: 14, color: MUTED };
const quote: CSSProperties = { margin: '10px 0 0', paddingLeft: 12, borderLeft: `2px solid ${GOLD}`, fontSize: 15, color: '#2E3A31', whiteSpace: 'pre-wrap' };
const link: CSSProperties = { color: INK, textUnderlineOffset: 3 };

function Row({ fresh, who, when, control, children }: { fresh: boolean; who: ReactNode; when: string; control: ReactNode; children: ReactNode }) {
  return (
    <article style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 28px', padding: '22px 0 22px 16px', borderBottom: `1px solid ${LINE}`, borderLeft: `3px solid ${fresh ? GOLD : 'transparent'}` }}>
      <div style={{ flex: '0 0 220px', minWidth: 0 }}>
        {who}
        <p suppressHydrationWarning style={{ margin: '6px 0 0', fontSize: 13, color: '#8B8F86' }}>{when}</p>
      </div>
      <div style={{ flex: '1 1 320px', minWidth: 0 }}>{children}</div>
      <div style={{ flex: '0 0 auto' }}>{control}</div>
    </article>
  );
}

function Who({ name, phone, wa }: { name: string; phone: string; wa: string }) {
  return (
    <>
      <p style={{ margin: 0, fontSize: 17, fontWeight: 800, color: INK }}>{name}</p>
      <p style={{ margin: '2px 0 0', fontSize: 14 }}>
        <a href={wa} target="_blank" rel="noreferrer" style={{ color: '#1F6B3A', fontWeight: 700, textUnderlineOffset: 3 }}>WhatsApp</a>
        <span style={{ color: '#B5AC98' }}> · </span>
        <a href={'tel:' + phone.replace(/[^\d+]/g, '')} style={{ color: MUTED, textUnderlineOffset: 3 }}>{phone}</a>
      </p>
    </>
  );
}

function StatusPicker({ value, onChange }: { value: Status; onChange: (s: Status) => Promise<void> }) {
  const [pending, start] = useTransition();
  const { toast } = useFeedback();
  return (
    <select aria-label="Status" value={value} disabled={pending} onChange={(e) => { const s = e.target.value as Status; start(async () => { await onChange(s); toast(`Marked as ${STATUS_LABELS[s].toLowerCase()}`); }); }}
      style={{ minHeight: 40, border: `1px solid ${value === 'NEW' ? GOLD : '#D9CDB4'}`, borderRadius: 10, padding: '0 10px', font: 'inherit', fontSize: 14, fontWeight: 700, color: INK, background: value === 'NEW' ? '#FBF1DC' : '#FFFCF6', opacity: pending ? 0.6 : 1, cursor: 'pointer' }}>
      {(Object.keys(STATUS_LABELS) as Status[]).map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
    </select>
  );
}

function SubmissionRow({ s }: { s: AdminData['submissions'][number] }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState('');
  const title = s.title || `${s.type.charAt(0)}${s.type.slice(1).toLowerCase()} in ${s.place}`;
  const { confirm, toast } = useFeedback();
  const publish = async () => {
    const yes = await confirm({ title: 'Publish to Stays?', body: `"${title}" goes live on Stays straight away. You can take it down any time from "Live on Stays".`, confirmLabel: 'Publish' });
    if (!yes) return;
    setError('');
    start(async () => {
      const r = await publishSubmission(s.id);
      if (!r.ok) { setError(r.error ?? 'Something went wrong.'); toast(r.error ?? 'Something went wrong.', 'error'); }
      else toast(`"${title}" is live on Stays`);
    });
  };
  const mark = async (status: 'NEW' | 'REVIEWED' | 'REJECTED') => {
    if (status === 'REJECTED' && !(await confirm({ title: 'Turn this down?', body: 'It moves to finished requests. You can bring it back later.', confirmLabel: 'Turn down', danger: true }))) return;
    start(async () => {
      await setSubmissionStatus(s.id, status);
      toast(status === 'REJECTED' ? 'Request turned down' : status === 'REVIEWED' ? 'Marked as being checked' : 'Request brought back');
    });
  };
  const done = s.status === 'PUBLISHED' || s.status === 'REJECTED';

  return (
    <Row fresh={s.status === 'NEW'}
      who={<Who name={s.name} phone={s.phone} wa={waLink(s.phone, `Hello ${s.name.split(' ')[0]}, this is Hibare about your property in ${s.place}.`)} />}
      when={ago(s.createdAt)}
      control={
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, opacity: pending ? 0.6 : 1 }}>
          {s.status === 'PUBLISHED' && s.slug && <Link href={`/stays/${s.slug}`} style={{ ...link, fontSize: 14, fontWeight: 700 }}>Live on Stays</Link>}
          {s.status === 'REJECTED' && <span style={{ fontSize: 14, fontWeight: 700, color: MUTED }}>Turned down</span>}
          {!done && <>
            <button type="button" onClick={publish} disabled={pending} style={{ minHeight: 42, padding: '0 18px', borderRadius: 999, border: 0, background: INK, color: '#FFFCF6', font: 'inherit', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>Publish to Stays</button>
            <span style={{ display: 'flex', gap: 14, fontSize: 13 }}>
              {s.status === 'NEW' && <button type="button" onClick={() => mark('REVIEWED')} disabled={pending} style={textBtn}>Seen, still checking</button>}
              <button type="button" onClick={() => mark('REJECTED')} disabled={pending} style={textBtn}>Turn down</button>
            </span>
          </>}
          {s.status === 'REJECTED' && <button type="button" onClick={() => mark('REVIEWED')} disabled={pending} style={textBtn}>Bring back</button>}
          {error && <span role="alert" style={{ fontSize: 13, fontWeight: 600, color: '#9A3B24' }}>{error}</span>}
        </div>
      }>
      <p style={lead}>{title} <span style={{ color: MUTED, fontWeight: 500 }}>· {s.place}</span></p>
      <p style={small}>{usd(s.priceUsd)} {STAYS[s.stay]} · {s.beds === 'Studio' ? 'Studio' : `${s.beds} bed`} · {s.baths} bath · {s.furnished ? 'Furnished' : 'Unfurnished'}</p>
      {s.amenities.length > 0 && <p style={small}>{s.amenities.join(', ')}</p>}
      {s.description && <p style={quote}>{s.description}</p>}
      {s.photoUrls.length > 0 ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {s.photoUrls.map((u, i) => <a key={u} href={u} target="_blank" rel="noreferrer"><img src={thumb(u)} alt={`Owner photo ${i + 1}`} style={thumbStyle} /></a>)}
        </div>
      ) : (
        <p style={{ ...small, fontSize: 13 }}>{s.photoNames.length ? `Photos picked: ${s.photoNames.join(', ')}. Ask the owner to send them on WhatsApp or email.` : 'No photos sent yet.'}</p>
      )}
    </Row>
  );
}

function ListingRow({ l, uploadsOn }: { l: AdminData['listings'][number]; uploadsOn: boolean }) {
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const { confirm, toast } = useFeedback();
  const toggle = async () => {
    if (l.live && !(await confirm({ title: 'Take this off Stays?', body: `"${l.title}" is hidden from the site but kept here, so you can put it back up any time.`, confirmLabel: 'Take down', danger: true }))) return;
    start(async () => {
      await setListingLive(l.id, !l.live);
      toast(l.live ? `"${l.title}" taken off Stays` : `"${l.title}" is back on Stays`);
    });
  };
  const onFiles = (files: File[]) => {
    if (!files.length) return;
    setNote(`Uploading 0 of ${files.length}…`);
    start(async () => {
      try {
        const urls = await uploadPhotos(files, 'listing', (n) => setNote(`Uploading ${n} of ${files.length}…`));
        await addListingPhotos(l.id, urls);
        setNote('');
        toast(urls.length === 1 ? 'Photo added' : `${urls.length} photos added`);
      } catch (err) {
        setNote('');
        toast(err instanceof Error ? err.message : 'Upload failed.', 'error');
      }
      if (fileRef.current) fileRef.current.value = '';
    });
  };
  const remove = async (id: string) => {
    if (!(await confirm({ title: 'Remove this photo?', body: 'It disappears from the listing on Stays.', confirmLabel: 'Remove', danger: true }))) return;
    start(async () => { await removeListingPhoto(id); toast('Photo removed'); });
  };
  const n = l.photos.length;
  return (
    <article style={{ padding: '18px 0 18px 16px', borderBottom: `1px solid ${LINE}` }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 24px', opacity: pending && !note ? 0.6 : l.live ? 1 : 0.65 }}>
        {n > 0 ? <img src={thumb(l.photos[0].url)} alt="" style={{ ...thumbStyle, width: 72, height: 54 }} /> : <span aria-hidden="true" style={{ ...thumbStyle, width: 72, height: 54, display: 'inline-block' }} />}
        <div style={{ flex: '1 1 280px', minWidth: 0 }}>
          <p style={lead}><Link href={`/stays/${l.slug}`} style={{ ...link, textDecoration: 'none' }}>{l.title}</Link> <span style={{ color: MUTED, fontWeight: 500 }}>· {l.place}</span></p>
          <p style={small}>{usd(l.priceUsd)} {STAYS[l.stay]} · {n} {n === 1 ? 'photo' : 'photos'} · {l.enquiries} {l.enquiries === 1 ? 'enquiry' : 'enquiries'}{l.live ? '' : ' · taken down'}</p>
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} style={{ ...textBtn, fontWeight: 700, color: INK }}>{open ? 'Close photos' : 'Photos'}</button>
        <button type="button" onClick={toggle} disabled={pending} style={{ minHeight: 40, padding: '0 16px', borderRadius: 999, border: `1.5px solid ${INK}`, background: l.live ? 'transparent' : INK, color: l.live ? INK : '#FFFCF6', font: 'inherit', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
          {l.live ? 'Take down' : 'Put back up'}
        </button>
      </div>
      {open && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {l.photos.map((p, i) => (
              <figure key={p.id} style={{ margin: 0, width: 132 }}>
                <img src={thumb(p.url)} alt={`Photo ${i + 1}`} style={{ ...thumbStyle, width: 132, height: 99, outline: i === 0 ? `3px solid ${GOLD}` : 'none' }} />
                <figcaption style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 12 }}>
                  {i === 0 ? <span style={{ fontWeight: 700, color: '#8A6A2F' }}>Cover</span> : <button type="button" disabled={pending} onClick={() => start(async () => { await makeCoverPhoto(p.id); toast('Cover photo changed'); })} style={{ ...textBtn, fontSize: 12 }}>Make cover</button>}
                  <button type="button" disabled={pending} onClick={() => remove(p.id)} style={{ ...textBtn, fontSize: 12, color: '#9A3B24' }}>Remove</button>
                </figcaption>
              </figure>
            ))}
            {n === 0 && <p style={{ ...small, margin: 0 }}>No photos yet.</p>}
          </div>
          {uploadsOn ? (
            <label style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', marginTop: 14, minHeight: 40, padding: '0 16px', borderRadius: 999, background: INK, color: '#FFFCF6', fontSize: 14, fontWeight: 700, cursor: pending ? 'default' : 'pointer', opacity: pending ? 0.6 : 1 }}>
              Add photos
              <input ref={fileRef} type="file" accept="image/*" multiple disabled={pending} onChange={(e) => onFiles(Array.from(e.target.files ?? []))} style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer' }} />
            </label>
          ) : (
            <p style={{ ...small, marginTop: 14 }}>Photo uploads switch on once Cloudinary is connected.</p>
          )}
          {note && <p role="status" style={{ ...small, marginTop: 10, fontWeight: 600 }}>{note}</p>}
        </div>
      )}
    </article>
  );
}

/** A small, fast version of a Cloudinary photo for thumbnails. Other links are used as they are. */
const thumb = (url: string) => url.replace('/image/upload/', '/image/upload/c_fill,w_264,h_198,f_auto,q_auto/');
const thumbStyle: CSSProperties = { width: 96, height: 72, objectFit: 'cover', borderRadius: 10, display: 'block', background: '#E8DFCB' };

const textBtn: CSSProperties = { background: 'none', border: 0, padding: 0, font: 'inherit', color: MUTED, textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' };

function Empty({ children }: { children: ReactNode }) {
  return <p style={{ margin: '36px 0', fontSize: 16, color: MUTED }}>{children}</p>;
}
