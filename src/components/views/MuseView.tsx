'use client';

import Link from 'next/link';
import { Fragment, useState, type ChangeEvent, type CSSProperties } from 'react';

const REELS = [
  { title: 'The walk-through', tag: 'HOME TOUR', text: 'Gimbal in hand, a creator takes a space from the front door to the balcony.', img: '/assets/7a4f30d4a68330d506772abad54ffc3f.jpg', alt: 'A creator filming a home tour on a phone gimbal' },
  { title: 'Lights, camera, stay', tag: 'STAYCATION REEL', text: 'Short, lifestyle-led shots that make a stay feel like an experience.', img: '/assets/eb010566069e35d51a6c84f8123745f7.jpg', alt: 'A creator filming inside an apartment' },
  { title: 'Living it in', tag: 'LIFESTYLE', text: 'A relaxed moment on the sofa, showing how a space really feels to live in.', img: '/assets/ccf6fbda26f278043271d0d3b985d738.jpg', alt: 'A creator relaxing on a sofa in a Hibare space' },
  { title: 'Cut and polish', tag: 'THE EDIT', text: 'Reviewing footage together and shaping it into a story guests want to book.', img: '/assets/b5dddf491d7a227c1b90bf14c196c04a.jpg', alt: 'Two creators reviewing footage together on a laptop' },
  { title: 'Welcome home', tag: 'KEY HANDOVER', text: 'The moment the keys change hands, and a new stay begins.', img: '/assets/a8178d6843e8d8af7816fd9ad7896cbc.jpg', alt: 'A key handover at a Hibare property' },
];

type MuseForm = { name: string; handle: string; platform: string; phone: string; about: string };

const railOn: CSSProperties = { border: '2px solid #C8A96B', background: '#1B3426' };
const railOff: CSSProperties = { border: '2px solid #2A4434', background: 'transparent' };

export default function MuseView() {
  const [f, setFormState] = useState<MuseForm>({ name: '', handle: '', platform: 'Instagram', phone: '', about: '' });
  const [submitted, setSubmitted] = useState(false);
  const [showErrState, setShowErr] = useState(false);
  const [reel, setReel] = useState(0);
  const [paused, setPaused] = useState(false);
  const enc = encodeURIComponent;
  const setF = (k: keyof MuseForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setFormState((s) => ({ ...s, [k]: e.target.value }));

  const missing: string[] = [];
  if (!f.name.trim()) missing.push('your name');
  if (!f.handle.trim()) missing.push('your handle');

  const mailto = 'mailto:Hibarestays@gmail.com?subject=' + enc('Muse Network application: ' + f.name) + '&body=' + enc(
    'Hello Hibare team,\n\nI would like to join the Muse Network.\n\nName: ' + f.name +
    '\nHandle: ' + f.handle +
    '\nPlatform: ' + f.platform +
    '\nWhatsApp: ' + f.phone +
    '\n\nWhat I create:\n' + f.about,
  );

  const n = REELS.length;
  const curIdx = Math.min(Math.max(reel, 0), n - 1);
  const go = (i: number) => () => setReel(((i % n) + n) % n);

  const slides = REELS.map((r, i) => ({ img: r.img, alt: r.alt, o: i === curIdx ? 1 : 0 }));
  const segs = REELS.map((_, i) => ({
    fill: (i < curIdx
      ? { width: '100%' }
      : i === curIdx
        ? { width: '100%', transformOrigin: 'left center', animation: 'hb-prog 5s linear forwards', animationPlayState: paused ? 'paused' : 'running' }
        : { width: 0 }) as CSSProperties,
    ended: i === curIdx ? go(curIdx + 1) : undefined,
  }));
  const rail = REELS.map((r, i) => ({
    title: r.title, tag: r.tag, img: r.img, num: i + 1 + ' / ' + n,
    pressed: i === curIdx,
    look: i === curIdx ? railOn : railOff,
    pick: go(i),
  }));
  const cur = REELS[curIdx];
  const prev = go(curIdx - 1);
  const next = go(curIdx + 1);
  const playing = !paused;
  const pausedAttr = paused;
  const pauseLabel = paused ? 'Play reels' : 'Pause reels';
  const togglePause = () => setPaused(!paused);
  const fm = f;
  const h = { name: setF('name'), handle: setF('handle'), platform: setF('platform'), phone: setF('phone'), about: setF('about') };
  const showForm = !submitted;
  const showErr = showErrState && missing.length > 0;
  const missingText = missing.join(', ');
  const submit = () => {
    if (missing.length > 0) { setShowErr(true); return; }
    setSubmitted(true);
    setShowErr(false);
  };
  const edit = () => setSubmitted(false);
  const toJoin = () => document.getElementById('muse-join')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5" }}>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(40px,6vw,80px) clamp(16px,4vw,48px) clamp(40px,6vw,72px)", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 56px" }}>
        <div style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
          <p className="rise d1" style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>HIBARE MUSE NETWORK</p>
          <h1 className="rise d2" style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(50px,8vw,96px)", lineHeight: "0.94", fontWeight: "600", color: "#162A1E", maxWidth: "10ch" }}>Spaces worth sharing.</h1>
          <p className="rise d3" style={{ margin: "0", fontSize: "18px", color: "#5B6258", maxWidth: "44ch" }}>A community of creators bringing spaces, places and experiences to life.</p>
          <div className="rise d3" style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
            <button type="button" className="btn" onClick={toJoin} style={{ minHeight: "48px", fontSize: "15px" }}>Join the network</button>
            <a className="btn-line" href="https://www.instagram.com/hibare_stays/" target="_blank" rel="noopener" style={{ minHeight: "48px", fontSize: "15px" }}>Follow Hibare_stays</a>
          </div>
        </div>
        <div style={{ flex: "1 1 380px", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "16px", alignItems: "start" }}>
          <div className="zoom rise d2" style={{ borderRadius: "28px" }}><img src="/assets/7a4f30d4a68330d506772abad54ffc3f.jpg" alt="A smiling creator filming a home tour on a phone gimbal in a bright Kigali apartment" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", display: "block" }} /></div>
          <div className="zoom rise d3" style={{ borderRadius: "28px", marginTop: "48px" }}><img src="/assets/b5dddf491d7a227c1b90bf14c196c04a.jpg" alt="Two creators reviewing footage together on a laptop with a view of the hills" style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", objectPosition: "35% center", display: "block" }} /></div>
        </div>
      </section>
    
      <section aria-label="Muse reels" style={{ background: "#0F1E15", color: "#F5EADC" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px)", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "40px 72px" }}>
    
          <div className="reveal" style={{ flex: "0 1 340px", width: "100%", maxWidth: "340px" }}>
            <div style={{ position: "relative", aspectRatio: "9 / 16", borderRadius: "34px", overflow: "hidden", border: "6px solid #223A2B", background: "#162A1E", boxShadow: "0 24px 60px rgba(0,0,0,0.45)" }}>
              {slides.map((r, rIndex) => (<Fragment key={rIndex}>
                <img className="slide hb-hero-img" src={r.img} alt={r.alt} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: `${r.o}` }} />
              </Fragment>))}
              <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "linear-gradient(180deg,rgba(10,20,14,0.55) 0%,rgba(10,20,14,0) 22%,rgba(10,20,14,0) 48%,rgba(10,20,14,0.88) 100%)", pointerEvents: "none" }}></div>
    
              <button type="button" onClick={prev} aria-label="Previous reel" style={{ position: "absolute", left: "0", top: "64px", width: "34%", height: "calc(100% - 64px)", border: "0", background: "transparent", cursor: "pointer", padding: "0", zIndex: "2" }}></button>
              <button type="button" onClick={next} aria-label="Next reel" style={{ position: "absolute", right: "0", top: "64px", width: "34%", height: "calc(100% - 64px)", border: "0", background: "transparent", cursor: "pointer", padding: "0", zIndex: "2" }}></button>
    
              <div style={{ position: "absolute", left: "12px", right: "12px", top: "12px", display: "flex", gap: "5px", zIndex: "3", pointerEvents: "none" }}>
                {segs.map((g, gIndex) => (<Fragment key={gIndex}>
                  <span style={{ flex: "1", height: "3px", borderRadius: "2px", background: "rgba(255,252,246,0.35)", overflow: "hidden", display: "block" }}>
                    <span onAnimationEnd={g.ended} style={{ display: "block", height: "100%", background: "#FFFCF6", ...g.fill }}></span>
                  </span>
                </Fragment>))}
              </div>
    
              <div style={{ position: "absolute", left: "14px", right: "14px", top: "26px", display: "flex", alignItems: "center", gap: "10px", zIndex: "3" }}>
                <span style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#FFFCF6", display: "inline-flex", alignItems: "center", justifyContent: "center", overflow: "hidden", flex: "none" }}><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ width: "78%", height: "78%", objectFit: "contain", display: "block" }} /></span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", lineHeight: "1.2", pointerEvents: "none" }}>
                  <span style={{ fontSize: "14px", fontWeight: "800", color: "#FFF8EC" }}>hibare_stays</span>
                  <span style={{ fontSize: "12px", color: "#E6C27A", fontWeight: "700" }}>Muse Network</span>
                </span>
                <button type="button" onClick={togglePause} aria-label={pauseLabel} aria-pressed={pausedAttr} style={{ width: "44px", height: "44px", borderRadius: "50%", border: "0", background: "rgba(15,30,21,0.55)", color: "#FFF8EC", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flex: "none" }}>
                  {paused && (<>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" /></svg>
                  </>)}
                  {playing && (<>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.5" height="15" rx="1" /><rect x="13.5" y="4.5" width="4.5" height="15" rx="1" /></svg>
                  </>)}
                </button>
              </div>
    
              <div style={{ position: "absolute", left: "18px", right: "18px", bottom: "20px", zIndex: "3", pointerEvents: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ alignSelf: "flex-start", background: "#C8A96B", color: "#162A1E", borderRadius: "999px", padding: "4px 11px", fontSize: "12px", fontWeight: "800" }}>{cur.tag}</span>
                <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "32px", lineHeight: "1", fontWeight: "700", color: "#FFF8EC" }}>{cur.title}</p>
                <p style={{ margin: "0", fontSize: "14px", color: "#F4EBDA" }}>{cur.text}</p>
              </div>
            </div>
          </div>
    
          <div className="reveal" style={{ flex: "1 1 340px", maxWidth: "520px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#C8A96B" }}>MUSE REELS</p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(38px,5vw,60px)", lineHeight: "0.98", fontWeight: "600", color: "#FFF8EC", maxWidth: "12ch" }}>Muses in action.</h2>
            <p style={{ margin: "0", color: "#DDD3BE", maxWidth: "44ch" }}>Highlights from the creators behind Hibare, from the first walk-through to the final edit. Tap the reel to move on, or pick one below.</p>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "8px", marginTop: "6px" }}>
              {rail.map((r, rIndex) => (<Fragment key={rIndex}>
                <button type="button" onClick={r.pick} aria-pressed={r.pressed} style={{ textAlign: "left", display: "flex", alignItems: "center", gap: "14px", minHeight: "56px", padding: "8px 14px 8px 8px", borderRadius: "16px", cursor: "pointer", font: "inherit", color: "#F5EADC", ...r.look }}>
                  <img src={r.img} alt="" style={{ width: "44px", height: "44px", borderRadius: "12px", objectFit: "cover", flex: "none", display: "block" }} />
                  <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", lineHeight: "1.25" }}>
                    <span style={{ fontSize: "15px", fontWeight: "800", color: "#FFF8EC" }}>{r.title}</span>
                    <span style={{ fontSize: "13px", color: "#C9BFA8" }}>{r.tag}</span>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#C8A96B" }}>{r.num}</span>
                </button>
              </Fragment>))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
              <button type="button" className="btn-gold" onClick={toJoin} style={{ minHeight: "48px", fontSize: "15px" }}>Join the network</button>
              <a className="btn-line" href="https://www.instagram.com/hibare_stays/" target="_blank" rel="noopener" style={{ minHeight: "48px", fontSize: "15px", borderColor: "#C8A96B", color: "#F5EADC" }}>Watch more on Instagram</a>
            </div>
          </div>
    
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px) clamp(48px,7vw,88px)", boxSizing: "border-box" }}>
        <h2 className="reveal" style={{ margin: "0 0 28px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>What Muse creators make</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "20px" }}>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>
            <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800", color: "#162A1E" }}>Home tours</h3>
            <p style={{ margin: "0", color: "#5B6258" }}>Walk-through videos that show a space the way a guest will see it.</p>
          </div>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2" /><circle cx="12" cy="12.5" r="3.5" /><path d="M8 6l1.5-2h5L16 6" /></svg>
            <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800", color: "#162A1E" }}>Staycation reels</h3>
            <p style={{ margin: "0", color: "#5B6258" }}>Short, lifestyle-led content that makes a stay feel like an experience.</p>
          </div>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", padding: "28px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "800", color: "#162A1E" }}>Neighbourhood guides</h3>
            <p style={{ margin: "0", color: "#5B6258" }}>Local places, food and routines that help people picture life in Kigali.</p>
          </div>
        </div>
      </section>
    
      <section style={{ background: "#162A1E", color: "#F5EADC" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px)", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 56px" }}>
          <div className="reveal zoom" style={{ flex: "1 1 360px", borderRadius: "28px" }}><img src="/assets/b5dddf491d7a227c1b90bf14c196c04a.jpg" alt="Two creators planning content on a laptop with a camera on the table" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
          <div className="reveal" style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#C8A96B" }}>FOR PROPERTY OWNERS</p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(36px,5vw,56px)", lineHeight: "0.98", fontWeight: "600", color: "#FFF8EC", maxWidth: "14ch" }}>Want your space seen by the right people?</h2>
            <p style={{ margin: "0", color: "#DDD3BE", maxWidth: "44ch" }}>List your property on Hibare and tell us you would like Muse creators to feature it.</p>
            <Link className="btn-gold" href="/list-property" style={{ minHeight: "48px", fontSize: "15px" }}>List a Property</Link>
          </div>
        </div>
      </section>
    
      <section id="muse-join" style={{ scrollMarginTop: "72px", maxWidth: "900px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
        {showForm && (<>
          <div className="reveal" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(22px,3.5vw,40px)" }}>
            <p style={{ margin: "0 0 6px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>JOIN THE NETWORK</p>
            <h2 style={{ margin: "0 0 6px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.4vw,48px)", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Create with Hibare</h2>
            <p style={{ margin: "0 0 22px", color: "#5B6258" }}>Tell us who you are and what you make. The Hibare team will get in touch.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="mj-name" className="lbl">Your name *</label>
                <input id="mj-name" className="fld" type="text" autoComplete="name" value={fm.name} onChange={h.name} />
              </div>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="mj-handle" className="lbl">Instagram or TikTok handle *</label>
                <input id="mj-handle" className="fld" type="text" value={fm.handle} onChange={h.handle} />
              </div>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="mj-plat" className="lbl">Main platform</label>
                <select id="mj-plat" className="fld" value={fm.platform} onChange={h.platform}>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div style={{ flex: "1 1 220px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="mj-phone" className="lbl">WhatsApp number</label>
                <input id="mj-phone" className="fld" type="tel" autoComplete="tel" value={fm.phone} onChange={h.phone} />
              </div>
              <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="mj-about" className="lbl">What do you create?</label>
                <textarea id="mj-about" className="fld-text" rows={4} value={fm.about} onChange={h.about}></textarea>
              </div>
            </div>
            {showErr && (<>
              <p role="alert" style={{ margin: "18px 0 0", padding: "12px 14px", borderRadius: "12px", background: "#F6E3DA", color: "#7A2E14", fontSize: "14px", fontWeight: "700" }}>Please add: {missingText}.</p>
            </>)}
            <button type="button" className="btn" onClick={submit} style={{ marginTop: "20px", minHeight: "52px", width: "100%", fontSize: "16px" }}>Review my application</button>
          </div>
        </>)}
        {submitted && (<>
          <div style={{ background: "#162A1E", color: "#F5EADC", borderRadius: "28px", padding: "clamp(24px,4vw,44px)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6.5" /></svg>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "42px", lineHeight: "1", fontWeight: "700", color: "#FFF8EC" }}>Almost there, {fm.name}.</h2>
            <p style={{ margin: "0", fontSize: "16px", color: "#DDD3BE" }}>Send your application to the Hibare team by email. Add a few links to your best work if you can.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "4px" }}>
              <a className="btn-gold" href={mailto} style={{ minHeight: "48px", fontSize: "15px" }}>Email my application</a>
              <button type="button" className="btn-line" onClick={edit} style={{ minHeight: "48px", borderColor: "#C8A96B", color: "#F5EADC" }}>Edit my details</button>
            </div>
          </div>
        </>)}
      </section>
    
    </div>
  );
}
