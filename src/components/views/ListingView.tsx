'use client';

import Link from 'next/link';
import { Fragment, useState, type ChangeEvent } from 'react';
import { useSite } from '@/components/SiteProvider';
import type { ListingWithRwf } from '@/data/listings';
import { sendEnquiry } from '@/app/stays/actions';
import { clearDraft, useDraft } from '@/lib/useDraft';

type EnquiryForm = { name: string; phone: string; date: string; msg: string };

/** `listing` comes from the database; when it is missing, `id` may be a preview made in this browser. */
export default function ListingView({ id, listing }: { id: string; listing: ListingWithRwf | null }) {
  const { saved: savedMap, toggleSave: toggleSaved } = useSite();
  const [i0, setI] = useState(0);
  const [ef, setEfState] = useState<EnquiryForm>({ name: '', phone: '', date: '', msg: '' });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [lb, setLb] = useState(false);
  const draftKey = 'hibare:enquiry:' + id;
  useDraft(draftKey, ef, (saved) => setEfState((f) => ({ ...f, ...saved })), !sent);

  const it = listing;
  if (!it) {
    return (
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: 'clamp(48px,7vw,88px) clamp(16px,4vw,48px)', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
        <h1 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 'clamp(42px,6vw,68px)', lineHeight: 0.98, fontWeight: 600, color: '#162A1E' }}>This space isn&apos;t listed any more.</h1>
        <p style={{ margin: 0, color: '#5B6258' }}>It may have been let, or the link is out of date.</p>
        <Link className="btn" href="/stays">See all spaces</Link>
      </div>
    );
  }

  const item = it;
  const photos = it.photos.slice(0, 6);
  const n = photos.length;
  const i = n ? i0 % n : 0;
  const enc = encodeURIComponent;
  const setEf = (k: keyof EnquiryForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setEfState((f) => ({ ...f, [k]: e.target.value }));
  const go = (d: number) => () => { if (n > 0) setI((i + d + n) % n); };

  const subject = 'Enquiry: ' + it.title + ' (' + it.place + ')';
  const body = 'Hello Hibare,\n\nI would like to enquire about "' + it.title + '" in ' + it.place + ', Kigali (' + it.price + ' ' + it.unit + ').\n\nName: ' + ef.name + '\nWhatsApp: ' + ef.phone + '\nMove-in or check-in date: ' + ef.date + '\n\n' + ef.msg;

  const mainTone = it.tone || '#DFE5D8';
  const hasPhotos = n > 0;
  const noPhotos = n === 0;
  const multi = n > 1;
  const counter = i + 1 + ' / ' + n;
  const curSrc = photos[i] || '';
  const [p1, p2, p3, p4, p5, p6] = [0, 1, 2, 3, 4, 5].map((k) => photos[k] || '');
  const [has1, has2, has3, has4, has5, has6] = [0, 1, 2, 3, 4, 5].map((k) => n > k);
  const [o1, o2, o3, o4, o5, o6] = [0, 1, 2, 3, 4, 5].map((k) => (i === k ? 1 : 0));
  const thumbs = photos.map((src, j) => ({
    src,
    n: j + 1,
    cur: j === i ? ('true' as const) : undefined,
    ring: j === i ? '#162A1E' : 'transparent',
    pick: () => setI(j),
  }));
  const prev = go(-1);
  const next = go(1);
  const lbOpen = lb && n > 0;
  const openLb = () => setLb(true);
  const closeLb = () => setLb(false);
  const facts = [
    { label: 'Type', value: it.typeLabel },
    { label: 'Bedrooms', value: it.beds },
    { label: 'Bathrooms', value: it.baths },
    { label: 'Furnishing', value: it.furnished },
    { label: 'Minimum stay', value: it.minStay },
  ];
  const amenities = it.amenities.map((name) => ({ name }));
  const setName = setEf('name');
  const setPhone = setEf('phone');
  const setDate = setEf('date');
  const setMsg = setEf('msg');
  const mailto = 'mailto:Hibarestays@gmail.com?subject=' + enc(subject) + '&body=' + enc(body);
  const markSent = async () => {
    if (busy) return;
    setErr('');
    if (!ef.name.trim() || !ef.phone.trim()) {
      setErr('Please add your name and WhatsApp number.');
      return;
    }
    setBusy(true);
    const res = await sendEnquiry({ slug: it.id, title: it.title, name: ef.name, phone: ef.phone, date: ef.date, msg: ef.msg });
    setBusy(false);
    if (res.ok) { setSent(true); clearDraft(draftKey); }
    else setErr(res.error);
  };
  const saved = !!savedMap[it.id];
  const savedAttr = saved;
  const saveLabel = saved ? 'Saved to your list' : 'Save this space';
  const toggleSave = () => toggleSaved(it.id);

  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5", minHeight: "100%" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "20px clamp(16px,4vw,48px) 72px", boxSizing: "border-box" }}>
    
        <Link href="/stays" style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1.5px solid #162A1E", background: "transparent", color: "#162A1E", font: "inherit", fontSize: "14px", fontWeight: "700", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px" }}>← All spaces</Link>
    
        <div className="rise" style={{ marginTop: "20px" }}>
          <div style={{ position: "relative", aspectRatio: "16 / 10", maxHeight: "680px", width: "100%", borderRadius: "28px", overflow: "hidden", background: `${mainTone}`, color: "#162A1E" }}>
            {has1 && (<>
              <img className="slide" src={p1} alt={`${item.title}, photo 1`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${o1}`, transition: "opacity .6s ease" }} />
            </>)}
            {has2 && (<>
              <img className="slide" src={p2} alt={`${item.title}, photo 2`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${o2}`, transition: "opacity .6s ease" }} />
            </>)}
            {has3 && (<>
              <img className="slide" src={p3} alt={`${item.title}, photo 3`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${o3}`, transition: "opacity .6s ease" }} />
            </>)}
            {has4 && (<>
              <img className="slide" src={p4} alt={`${item.title}, photo 4`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${o4}`, transition: "opacity .6s ease" }} />
            </>)}
            {has5 && (<>
              <img className="slide" src={p5} alt={`${item.title}, photo 5`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${o5}`, transition: "opacity .6s ease" }} />
            </>)}
            {has6 && (<>
              <img className="slide" src={p6} alt={`${item.title}, photo 6`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${o6}`, transition: "opacity .6s ease" }} />
            </>)}
            {noPhotos && (<>
              <div style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg viewBox="0 0 120 90" width="22%" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: "0.45" }}>
                  <rect x="30" y="14" width="60" height="68" rx="3" />
                  <path d="M42 30h10M68 30h10M42 46h10M68 46h10M54 82V64h12v18" />
                  <path d="M14 82h92" />
                </svg>
              </div>
            </>)}
    
            <span style={{ position: "absolute", left: "16px", top: "16px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFCF6", borderRadius: "999px", padding: "6px 12px", fontSize: "12px", fontWeight: "700", color: "#162A1E", zIndex: "2" }}>
              <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C8A96B", display: "inline-block" }}></span>{item.avail}
            </span>
    
            {hasPhotos && (<>
              <button type="button" onClick={openLb} aria-label="Open photos full screen" style={{ position: "absolute", right: "16px", top: "16px", minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "0", background: "#FFFCF6", color: "#162A1E", font: "inherit", fontSize: "13px", fontWeight: "700", cursor: "pointer", zIndex: "3", display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
                View full screen
              </button>
            </>)}
    
            {multi && (<>
              <button type="button" onClick={prev} aria-label="Previous photo" style={{ position: "absolute", left: "16px", top: "50%", marginTop: "-24px", width: "48px", height: "48px", borderRadius: "50%", border: "0", background: "rgba(255,252,246,0.94)", color: "#162A1E", cursor: "pointer", zIndex: "3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" onClick={next} aria-label="Next photo" style={{ position: "absolute", right: "16px", top: "50%", marginTop: "-24px", width: "48px", height: "48px", borderRadius: "50%", border: "0", background: "rgba(255,252,246,0.94)", color: "#162A1E", cursor: "pointer", zIndex: "3", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
              <span style={{ position: "absolute", right: "16px", bottom: "16px", background: "rgba(22,42,30,0.8)", color: "#FFF8EC", borderRadius: "999px", padding: "4px 12px", fontSize: "13px", fontWeight: "700", zIndex: "2" }}>{counter}</span>
            </>)}
          </div>
    
          {multi && (<>
            <div style={{ marginTop: "12px", display: "flex", gap: "10px", overflowX: "auto", padding: "4px 2px 8px" }}>
              {thumbs.map((t, tIndex) => (<Fragment key={tIndex}>
                <button type="button" className="thumb" onClick={t.pick} aria-label={`Show photo ${t.n}`} aria-current={t.cur} style={{ flex: "0 0 auto", width: "120px", aspectRatio: "4 / 3", padding: "0", borderRadius: "14px", overflow: "hidden", cursor: "pointer", background: "#E8DFCB", border: `3px solid ${t.ring}` }}>
                  <img src={t.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </button>
              </Fragment>))}
            </div>
          </>)}
        </div>
    
        <div style={{ marginTop: "36px", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "36px 48px" }}>
    
          <div style={{ flex: "1 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "36px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#7A5F26" }}>{item.tag}</p>
              <h1 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(42px,6vw,68px)", lineHeight: "0.98", fontWeight: "600", color: "#162A1E" }}>{item.title}</h1>
              <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "6px", fontSize: "15px", color: "#5B6258" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                {item.place}, Kigali
              </p>
            </div>
    
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: "12px" }}>
              {facts.map((f, fIndex) => (<Fragment key={fIndex}>
                <div style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "16px", padding: "14px 16px" }}>
                  <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.04em", color: "#5B6258" }}>{f.label}</p>
                  <p style={{ margin: "2px 0 0", fontSize: "18px", fontWeight: "700", color: "#162A1E" }}>{f.value}</p>
                </div>
              </Fragment>))}
            </div>
    
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "36px", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>About this space</h2>
              <p style={{ margin: "0", fontSize: "16px", color: "#2F3A32", maxWidth: "60ch" }}>{item.desc}</p>
            </div>
    
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "36px", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>What's included</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "10px 24px" }}>
                {amenities.map((a, aIndex) => (<Fragment key={aIndex}>
                  <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "10px", fontSize: "15px", fontWeight: "600" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    {a.name}
                  </p>
                </Fragment>))}
              </div>
            </div>
    
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 20px", background: "#162A1E", color: "#F5EADC", borderRadius: "24px", padding: "18px" }}>
              <img src="/assets/6169b73a506aecf1afb1948bf368dad2.jpg" alt="Hibare Movers team carrying branded boxes on a trolley" style={{ flex: "0 0 auto", width: "160px", aspectRatio: "4 / 3", objectFit: "cover", borderRadius: "14px", display: "block" }} />
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
                <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "32px", lineHeight: "1", fontWeight: "600" }}>Moving in? Let Hibare Movers handle it.</p>
                <Link href="/movers" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", border: "0", background: "#C8A96B", color: "#162A1E", font: "inherit", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>Get a moving quote →</Link>
              </div>
            </div>
          </div>
    
          <aside style={{ flex: "1 1 320px", maxWidth: "420px", boxSizing: "border-box", position: "sticky", top: "88px", background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 12px 32px rgba(22,42,30,0.1)" }}>
            <p style={{ margin: "0" }}><span style={{ fontSize: "36px", fontWeight: "800", letterSpacing: "-0.02em", color: "#162A1E" }}>{item.price}</span> <span style={{ fontSize: "15px", color: "#5B6258" }}>{item.unit}</span></p>
            <p style={{ margin: "2px 0 0", fontSize: "15px", color: "#5B6258" }}>{item.rwf}</p>
            <p style={{ margin: "0", fontSize: "14px", color: "#5B6258" }}>{item.avail} · minimum stay {item.minStay}</p>
    
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingTop: "14px", borderTop: "1px solid #E3D8C3" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="d-name" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.04em", color: "#5B6258" }}>Your name</label>
                <input id="d-name" type="text" autoComplete="name" value={ef.name} onChange={setName} style={{ minHeight: "44px", border: "1px solid #D9CDB4", borderRadius: "10px", padding: "0 12px", font: "inherit", color: "#17211A", background: "#FFFCF6", boxSizing: "border-box", width: "100%" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="d-phone" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.04em", color: "#5B6258" }}>WhatsApp number</label>
                <input id="d-phone" type="tel" autoComplete="tel" value={ef.phone} onChange={setPhone} style={{ minHeight: "44px", border: "1px solid #D9CDB4", borderRadius: "10px", padding: "0 12px", font: "inherit", color: "#17211A", background: "#FFFCF6", boxSizing: "border-box", width: "100%" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="d-date" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.04em", color: "#5B6258" }}>Move-in or check-in date</label>
                <input id="d-date" type="date" value={ef.date} onChange={setDate} style={{ minHeight: "44px", border: "1px solid #D9CDB4", borderRadius: "10px", padding: "0 12px", font: "inherit", color: "#17211A", background: "#FFFCF6", boxSizing: "border-box", width: "100%" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="d-msg" style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.04em", color: "#5B6258" }}>Message (optional)</label>
                <textarea id="d-msg" rows={3} value={ef.msg} onChange={setMsg} style={{ border: "1px solid #D9CDB4", borderRadius: "10px", padding: "10px 12px", font: "inherit", color: "#17211A", background: "#FFFCF6", resize: "vertical", boxSizing: "border-box", width: "100%" }}></textarea>
              </div>
              <button type="button" onClick={markSent} disabled={busy || sent} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "50px", borderRadius: "999px", border: "0", background: "#162A1E", color: "#FFFCF6", font: "inherit", fontSize: "15px", fontWeight: "700", cursor: busy || sent ? "default" : "pointer", opacity: busy ? 0.7 : 1 }}>{sent ? 'Enquiry sent' : busy ? 'Sending…' : 'Send enquiry'}</button>
              {sent && (<>
                <p style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#162A1E" }}>Thanks, {ef.name.trim().split(' ')[0]}. We have your enquiry and will reply on WhatsApp.</p>
              </>)}
              {err && (<>
                <p role="alert" style={{ margin: "0", fontSize: "14px", fontWeight: "600", color: "#9A3B24" }}>{err} <a href={mailto} style={{ color: "#162A1E" }}>Or email us instead</a>.</p>
              </>)}
            </div>
    
            <button type="button" onClick={toggleSave} aria-pressed={savedAttr} style={{ minHeight: "44px", borderRadius: "999px", border: "1.5px solid #162A1E", background: "transparent", color: "#162A1E", font: "inherit", fontSize: "14px", fontWeight: "700", cursor: "pointer" }}>{saveLabel}</button>
          </aside>
    
        </div>
      </div>
    
      {lbOpen && (<>
        <div className="lb-in" role="dialog" aria-label="Photo viewer" style={{ position: "fixed", left: "0", top: "0", right: "0", bottom: "0", zIndex: "100", background: "rgba(10,20,14,0.95)", display: "flex", alignItems: "center", justifyContent: "center", padding: "clamp(12px,3vw,40px)", boxSizing: "border-box" }}>
          <img src={curSrc} alt={`${item.title}, enlarged photo`} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", borderRadius: "12px", display: "block" }} />
          <button type="button" onClick={closeLb} aria-label="Close photo viewer" style={{ position: "absolute", right: "16px", top: "16px", width: "48px", height: "48px", borderRadius: "50%", border: "0", background: "#FFFCF6", color: "#162A1E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          {multi && (<>
            <button type="button" onClick={prev} aria-label="Previous photo" style={{ position: "absolute", left: "16px", top: "50%", marginTop: "-24px", width: "48px", height: "48px", borderRadius: "50%", border: "0", background: "#FFFCF6", color: "#162A1E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" onClick={next} aria-label="Next photo" style={{ position: "absolute", right: "16px", top: "50%", marginTop: "-24px", width: "48px", height: "48px", borderRadius: "50%", border: "0", background: "#FFFCF6", color: "#162A1E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <span style={{ position: "absolute", left: "50%", bottom: "20px", marginLeft: "-30px", background: "rgba(255,252,246,0.95)", color: "#162A1E", borderRadius: "999px", padding: "4px 14px", fontSize: "13px", fontWeight: "700" }}>{counter}</span>
          </>)}
        </div>
      </>)}
    </div>
  );
}
