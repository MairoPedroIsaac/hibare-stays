'use client';

import Link from 'next/link';
import { Fragment, useState, type ChangeEvent, type CSSProperties } from 'react';
import { useListings, useSite } from '@/components/SiteProvider';
import type { Filters, ListingWithRwf } from '@/data/listings';

const dotOn: CSSProperties = { width: 20, background: '#FFFCF6' };
const dotOff: CSSProperties = { width: 6, background: 'rgba(255,252,246,0.6)' };

export default function StaysView({ published }: { published: ListingWithRwf[] }) {
  const { filters, setFilter, resetFilters, saved, toggleSave } = useSite();
  const listings = useListings(published);
  // Which photo each card is showing, by listing id.
  const [idx, setIdx] = useState<Record<string, number>>({});
  const setF = (k: keyof Filters) => (e: ChangeEvent<HTMLSelectElement>) => setFilter(k, e.target.value);

  const { type, place, stay } = filters;
  const rows = listings.filter((l) =>
    (type === 'any' || l.type === type) &&
    (place === 'any' || l.place === place) &&
    (stay === 'any' || l.stay === stay),
  );

  const cards = rows.map((l) => {
    const ph = l.photos.slice(0, 4);
    const n = ph.length;
    const i = n ? (idx[l.id] || 0) % n : 0;
    return {
      ...l,
      tone: l.tone || '#EAE0CC',
      isNew: !!l.isNew,
      multi: n > 1,
      noPhotos: n === 0,
      p1: ph[0] || '', p2: ph[1] || '', p3: ph[2] || '', p4: ph[3] || '',
      has1: n > 0, has2: n > 1, has3: n > 2, has4: n > 3,
      o1: i === 0 ? 1 : 0, o2: i === 1 ? 1 : 0, o3: i === 2 ? 1 : 0, o4: i === 3 ? 1 : 0,
      dot1: i === 0 ? dotOn : dotOff, dot2: i === 1 ? dotOn : dotOff, dot3: i === 2 ? dotOn : dotOff, dot4: i === 3 ? dotOn : dotOff,
      counter: i + 1 + ' / ' + n,
      isSaved: !!saved[l.id],
      isUnsaved: !saved[l.id],
      savedAttr: !!saved[l.id],
      prev: () => setIdx((s) => ({ ...s, [l.id]: (i + n - 1) % n })),
      next: () => setIdx((s) => ({ ...s, [l.id]: (i + 1) % n })),
      toggleSave: () => toggleSave(l.id),
    };
  });

  const fType = type;
  const fPlace = place;
  const fStay = stay;
  const onType = setF('type');
  const onPlace = setF('place');
  const onStay = setF('stay');
  const reset = resetFilters;
  const count = cards.length;
  const noResults = count === 0;
  const countLabel = count + (count === 1 ? ' space' : ' spaces') + ' available';

  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5" }}>
    
      <section style={{ background: "#162A1E", color: "#F5EADC" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(40px,6vw,72px) clamp(16px,4vw,48px) 96px", boxSizing: "border-box" }}>
          <p className="rise d1" style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#E6C27A" }}>HIBARE STAYS</p>
          <h1 className="rise d2" style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(46px,7vw,84px)", lineHeight: "0.96", fontWeight: "600", color: "#FFF8EC", maxWidth: "14ch" }}>Find your space.</h1>
          <p className="rise d3" style={{ margin: "16px 0 0", fontSize: "18px", color: "#DDD3BE", maxWidth: "44ch" }}>Browse apartments, villas and studios across Kigali. Swipe through the photos, then enquire in a tap.</p>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
        <div role="search" style={{ position: "relative", marginTop: "-56px", display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-end", background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "20px", padding: "16px", boxShadow: "0 14px 40px rgba(22,42,30,0.14)" }}>
          <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="s-type" className="lbl">Property type</label>
            <select id="s-type" className="fld" value={fType} onChange={onType}>
              <option value="any">Any property</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="studio">Studio</option>
            </select>
          </div>
          <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="s-place" className="lbl">Location</label>
            <select id="s-place" className="fld" value={fPlace} onChange={onPlace}>
              <option value="any">All of Kigali</option>
              <option value="Kiyovu">Kiyovu</option>
              <option value="Kimihurura">Kimihurura</option>
              <option value="Kacyiru">Kacyiru</option>
              <option value="Nyarutarama">Nyarutarama</option>
              <option value="Gishushu">Gishushu</option>
            </select>
          </div>
          <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="s-stay" className="lbl">Stay duration</label>
            <select id="s-stay" className="fld" value={fStay} onChange={onStay}>
              <option value="any">Any duration</option>
              <option value="short">Short stay (nights)</option>
              <option value="monthly">Monthly</option>
              <option value="long">Long-term (12+ months)</option>
            </select>
          </div>
          <button type="button" className="btn-line" onClick={reset} style={{ flex: "1 1 140px", minHeight: "48px" }}>Clear filters</button>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(28px,4vw,48px) clamp(16px,4vw,48px) 0", boxSizing: "border-box" }}>
        <p style={{ margin: "0 0 20px", color: "#5B6258", fontSize: "15px", fontWeight: "600" }}>{countLabel}</p>
    
        {noResults && (<>
          <div style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "20px", padding: "32px 24px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
            <p style={{ margin: "0", fontSize: "18px", fontWeight: "700" }}>No spaces match those filters yet.</p>
            <p style={{ margin: "0", color: "#5B6258" }}>Try a different neighbourhood or duration, or see everything available.</p>
            <button type="button" className="btn" onClick={reset}>Show all spaces</button>
          </div>
        </>)}
    
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,320px),1fr))", gap: "28px" }}>
          {cards.map((l, lIndex) => (<Fragment key={lIndex}>
            <article className="lcard reveal" style={{ display: "flex", flexDirection: "column", background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", overflow: "hidden" }}>
              <div style={{ position: "relative", aspectRatio: "4 / 3", background: `${l.tone}`, overflow: "hidden", color: "#162A1E" }}>
                {l.has1 && (<>
                  <img className="slide" src={l.p1} alt={`${l.title}, photo 1`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${l.o1}` }} />
                </>)}
                {l.has2 && (<>
                  <img className="slide" src={l.p2} alt={`${l.title}, photo 2`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${l.o2}` }} />
                </>)}
                {l.has3 && (<>
                  <img className="slide" src={l.p3} alt={`${l.title}, photo 3`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${l.o3}` }} />
                </>)}
                {l.has4 && (<>
                  <img className="slide" src={l.p4} alt={`${l.title}, photo 4`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", opacity: `${l.o4}` }} />
                </>)}
                {l.noPhotos && (<>
                  <div style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 120 90" width="34%" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ opacity: "0.45" }}>
                      <rect x="30" y="14" width="60" height="68" rx="3" />
                      <path d="M42 30h10M68 30h10M42 46h10M68 46h10M54 82V64h12v18" />
                      <path d="M14 82h92" />
                    </svg>
                  </div>
                </>)}
                <Link href={`/stays/${l.id}`} aria-label={`View ${l.title}`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", border: "0", background: "transparent", cursor: "pointer", padding: "0", zIndex: "1" }}></Link>
                <div style={{ position: "absolute", left: "12px", top: "12px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px", zIndex: "2", pointerEvents: "none" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFCF6", borderRadius: "999px", padding: "5px 11px", fontSize: "12px", fontWeight: "700", color: "#162A1E" }}>
                    <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C8A96B", display: "inline-block" }}></span>{l.avail}
                  </span>
                  {l.isNew && (<>
                    <span style={{ display: "inline-flex", background: "#C8A96B", borderRadius: "999px", padding: "5px 11px", fontSize: "12px", fontWeight: "700", color: "#162A1E" }}>Your listing · preview</span>
                  </>)}
                </div>
                <button type="button" onClick={l.toggleSave} aria-label={`Save ${l.title}`} aria-pressed={l.savedAttr} style={{ position: "absolute", right: "8px", top: "8px", width: "44px", height: "44px", borderRadius: "50%", border: "0", background: "#FFFCF6", color: "#162A1E", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: "3" }}>
                  {l.isSaved && (<>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#162A1E" stroke="#162A1E" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 2.7c0 5.4-7.5 10-7.5 10z" /></svg>
                  </>)}
                  {l.isUnsaved && (<>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 2.7c0 5.4-7.5 10-7.5 10z" /></svg>
                  </>)}
                </button>
                {l.multi && (<>
                  <button type="button" className="arrow" onClick={l.prev} aria-label={`Previous photo of ${l.title}`} style={{ left: "10px" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                  </button>
                  <button type="button" className="arrow" onClick={l.next} aria-label={`Next photo of ${l.title}`} style={{ right: "10px" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                  </button>
                  <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "12px", display: "flex", justifyContent: "center", gap: "6px", zIndex: "2", pointerEvents: "none" }}>
                    {l.has1 && (<><span style={{ display: "block", height: "6px", borderRadius: "3px", transition: "all .3s", ...l.dot1 }}></span></>)}
                    {l.has2 && (<><span style={{ display: "block", height: "6px", borderRadius: "3px", transition: "all .3s", ...l.dot2 }}></span></>)}
                    {l.has3 && (<><span style={{ display: "block", height: "6px", borderRadius: "3px", transition: "all .3s", ...l.dot3 }}></span></>)}
                    {l.has4 && (<><span style={{ display: "block", height: "6px", borderRadius: "3px", transition: "all .3s", ...l.dot4 }}></span></>)}
                  </span>
                  <span style={{ position: "absolute", right: "12px", bottom: "10px", background: "rgba(22,42,30,0.78)", color: "#FFF8EC", borderRadius: "999px", padding: "3px 10px", fontSize: "12px", fontWeight: "700", zIndex: "2", pointerEvents: "none" }}>{l.counter}</span>
                </>)}
              </div>
              <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "10px", padding: "18px 20px 20px" }}>
                <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#7A5F26" }}>{l.tag}</p>
                <h3 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "30px", lineHeight: "1.02", fontWeight: "700", color: "#162A1E" }}><Link className="card-title" href={`/stays/${l.id}`}>{l.title}</Link></h3>
                <p style={{ margin: "0", display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", color: "#5B6258" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
                  {l.place}, Kigali
                </p>
                <div style={{ marginTop: "auto", paddingTop: "8px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                  <p style={{ margin: "0" }}><span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.02em", color: "#162A1E" }}>{l.price}</span> <span style={{ fontSize: "14px", color: "#5B6258" }}>{l.unit}</span></p>
                  <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#5B6258" }}>{l.rwf}</p>
                  <Link className="btn" href={`/stays/${l.id}`}>View space</Link>
                </div>
              </div>
            </article>
          </Fragment>))}
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
        <div className="reveal" style={{ background: "#162A1E", color: "#F5EADC", borderRadius: "28px", padding: "clamp(24px,4vw,44px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 32px" }}>
          <div>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(32px,4vw,46px)", lineHeight: "1", fontWeight: "600", color: "#FFF8EC" }}>Own a property in Kigali?</h2>
            <p style={{ margin: "8px 0 0", color: "#DDD3BE" }}>List it on Hibare and reach people looking for their next space.</p>
          </div>
          <Link className="btn-gold" href="/list-property" style={{ minHeight: "48px", fontSize: "15px" }}>List a Property</Link>
        </div>
      </section>
    
    </div>
  );
}
