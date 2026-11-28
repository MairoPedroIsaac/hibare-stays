'use client';

import Link from 'next/link';
import { Fragment, type ChangeEvent } from 'react';
import { useListings, useSite } from '@/components/SiteProvider';
import LivingPhoto, { Bird, Glow, Haze, Steam } from '@/components/LivingPhoto';
import type { Filters, ListingWithRwf } from '@/data/listings';

// Optional background clips (e.g. /video/kigali-hero.mp4 in public/). Leave undefined to use the living photos.
const HERO_VIDEO: string | undefined = undefined;
const LIFESTYLE_VIDEO: string | undefined = undefined;

export default function HomeView({ published }: { published: ListingWithRwf[] }) {
  const { filters, setFilter } = useSite();
  const listings = useListings(published);
  const setF = (k: keyof Filters) => (e: ChangeEvent<HTMLSelectElement>) => setFilter(k, e.target.value);

  const fType = filters.type;
  const fPlace = filters.place;
  const fStay = filters.stay;
  const onType = setF('type');
  const onPlace = setF('place');
  const onStay = setF('stay');
  const allLabel = 'View all ' + listings.length + (listings.length === 1 ? ' property' : ' properties');
  const picked = listings.filter((l) => l.featured).length ? listings.filter((l) => l.featured) : listings.slice(0, 3);
  const featured = picked.map((l) => ({
    ...l,
    tone: l.tone || '#EAE0CC',
    photo: l.photos[0] || '',
    hasPhoto: !!l.photos[0],
  }));

  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5" }}>
    
      <div style={{ position: "relative", background: "#162A1E", overflow: "hidden", minHeight: "clamp(480px,60vw,660px)", display: "flex", alignItems: "center" }}>
        <LivingPhoto
          src="/assets/564bef55032e8248729570398fdc4771.jpg"
          alt="Sunset over Kigali's green hills with modern white and green apartment buildings among the trees"
          ratio={1672 / 889}
          focusY={0.4}
          boxClassName="hb-hero-img"
          videoSrc={HERO_VIDEO}
        >
          <Haze height={42} />
          <Glow x={93.5} y={34} size={24} color="rgba(255,214,140,0.6)" />
          <Bird y={16} scale={1.1} duration={42} />
          <Bird y={19} scale={0.8} duration={46} delay={-3} />
          <Bird y={13} scale={0.7} duration={55} delay={-24} />
        </LivingPhoto>
        <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "linear-gradient(90deg,rgba(15,30,21,0.80) 0%,rgba(15,30,21,0.52) 58%,rgba(15,30,21,0.32) 100%)" }}></div>
        <div style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "48px clamp(16px,4vw,48px) 112px", boxSizing: "border-box" }}>
          <p className="rise d1" style={{ margin: "0 0 14px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#E6C27A" }}>KIGALI · FIND YOUR SPACE</p>
          <h1 className="rise d2" style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(48px,8.4vw,96px)", lineHeight: "0.96", fontWeight: "600", letterSpacing: "-0.01em", color: "#FFF8EC", maxWidth: "13ch" }}>Find a place to call yours.</h1>
          <p className="rise d3" style={{ margin: "20px 0 0", fontSize: "clamp(16px,2vw,20px)", color: "#F4EBDA", maxWidth: "40ch" }}>Stay, rent, or discover your next space in Kigali.</p>
        </div>
      </div>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(16px,4vw,48px) 24px", boxSizing: "border-box" }}>
        <div role="search" className="rise d3" style={{ position: "relative", marginTop: "-64px", display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-end", background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "20px", padding: "16px", boxShadow: "0 14px 40px rgba(22,42,30,0.14)" }}>
          <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="f-type" className="lbl">I'm looking for</label>
            <select id="f-type" className="fld" value={fType} onChange={onType}>
              <option value="any">Any property</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="studio">Studio</option>
            </select>
          </div>
          <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="f-place" className="lbl">Location</label>
            <select id="f-place" className="fld" value={fPlace} onChange={onPlace}>
              <option value="any">All of Kigali</option>
              <option value="Kiyovu">Kiyovu</option>
              <option value="Kimihurura">Kimihurura</option>
              <option value="Kacyiru">Kacyiru</option>
              <option value="Nyarutarama">Nyarutarama</option>
              <option value="Gishushu">Gishushu</option>
            </select>
          </div>
          <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <label htmlFor="f-stay" className="lbl">Stay duration</label>
            <select id="f-stay" className="fld" value={fStay} onChange={onStay}>
              <option value="any">Any duration</option>
              <option value="short">Short stay (nights)</option>
              <option value="monthly">Monthly</option>
              <option value="long">Long-term (12+ months)</option>
            </select>
          </div>
          <Link className="btn" href="/stays" style={{ flex: "1 1 200px", minHeight: "48px", fontSize: "15px" }}>Search properties</Link>
        </div>
      </section>
    
      <div className="mq" style={{ marginTop: "20px", borderTop: "1px solid #E3D8C3", borderBottom: "1px solid #E3D8C3", background: "#FFFCF6" }}>
        <div className="mq-track" aria-hidden="true">
          <div style={{ display: "flex", alignItems: "center", gap: "36px", padding: "16px 18px", whiteSpace: "nowrap", fontFamily: "var(--font-serif)", fontSize: "28px", fontWeight: "600", color: "#162A1E" }}>
            <span>Kiyovu</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Kimihurura</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Kacyiru</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Nyarutarama</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Gishushu</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>More than stays. It's a lifestyle.</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "36px", padding: "16px 18px", whiteSpace: "nowrap", fontFamily: "var(--font-serif)", fontSize: "28px", fontWeight: "600", color: "#162A1E" }}>
            <span>Kiyovu</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Kimihurura</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Kacyiru</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Nyarutarama</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>Gishushu</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} /><span>More than stays. It's a lifestyle.</span><img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" style={{ height: "22px", width: "auto" }} />
          </div>
        </div>
      </div>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(36px,5vw,64px) clamp(16px,4vw,48px) 0", boxSizing: "border-box" }}>
        <div className="reveal" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "8px 24px", marginBottom: "24px" }}>
          <div>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>Featured spaces</h2>
            <p style={{ margin: "8px 0 0", color: "#5B6258", fontSize: "15px" }}>Hand-picked places, chosen by the Hibare team</p>
          </div>
          <Link className="btn-line" href="/stays">{allLabel} →</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "28px" }}>
          {featured.map((l, lIndex) => (<Fragment key={lIndex}>
            <article className="lcard reveal" style={{ display: "flex", flexDirection: "column", background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", overflow: "hidden" }}>
              <div className="zoom" style={{ position: "relative", aspectRatio: "4 / 3", background: `${l.tone}` }}>
                {l.hasPhoto && (<>
                  <img src={l.photo} alt={l.title} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </>)}
                <Link href={`/stays/${l.id}`} aria-label={`View ${l.title}`} style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", border: "0", background: "transparent", cursor: "pointer", padding: "0", zIndex: "1" }}></Link>
                <span style={{ position: "absolute", left: "12px", top: "12px", display: "inline-flex", alignItems: "center", gap: "6px", background: "#FFFCF6", borderRadius: "999px", padding: "5px 11px", fontSize: "12px", fontWeight: "700", color: "#162A1E", zIndex: "2", pointerEvents: "none" }}>
                  <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C8A96B", display: "inline-block" }}></span>{l.avail}
                </span>
                <span style={{ position: "absolute", right: "12px", top: "12px", display: "inline-flex", background: "#162A1E", color: "#E6C27A", borderRadius: "999px", padding: "5px 11px", fontSize: "12px", fontWeight: "700", zIndex: "2", pointerEvents: "none" }}>Featured</span>
              </div>
              <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "8px", padding: "18px 20px 20px" }}>
                <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.08em", color: "#7A5F26" }}>{l.tag}</p>
                <h3 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "30px", lineHeight: "1.02", fontWeight: "700", color: "#162A1E" }}><Link className="card-title" href={`/stays/${l.id}`}>{l.title}</Link></h3>
                <p style={{ margin: "0", fontSize: "14px", color: "#5B6258" }}>{l.place}, Kigali</p>
                <div style={{ marginTop: "auto", paddingTop: "8px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
                  <p style={{ margin: "0" }}><span style={{ fontSize: "26px", fontWeight: "800", letterSpacing: "-0.02em", color: "#162A1E" }}>{l.price}</span> <span style={{ fontSize: "14px", color: "#5B6258" }}>{l.unit}</span></p>
                  <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#5B6258" }}>{l.rwf}</p>
                  <Link className="btn" href={`/stays/${l.id}`}>View space</Link>
                </div>
              </div>
            </article>
          </Fragment>))}
        </div>
        <div className="reveal" style={{ marginTop: "36px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center" }}>
          <Link className="btn" href="/stays" style={{ minHeight: "56px", padding: "0 36px", fontSize: "16px" }}>{allLabel} →</Link>
          <p style={{ margin: "0", fontSize: "14px", color: "#5B6258" }}>Filter by area, type and stay length on the Stays page.</p>
        </div>
      </section>
    
      <section style={{ position: "relative", overflow: "hidden", minHeight: "clamp(400px,52vw,540px)", display: "flex", alignItems: "center", marginTop: "clamp(56px,8vw,104px)", background: "#162A1E" }}>
        <LivingPhoto
          src="/assets/7df5fe975e19f904347401f72df00d52.jpg"
          alt="A balcony at sunset with wicker chairs and tea, overlooking Kigali's hills"
          ratio={1400 / 1050}
          boxClassName="para-img"
          frameStyle={{ top: "-8%", height: "116%" }}
          videoSrc={LIFESTYLE_VIDEO}
        >
          <Glow x={96.8} y={31} size={18} color="rgba(255,206,130,0.6)" />
          <Glow x={60.5} y={59.5} size={8} color="rgba(255,186,90,0.75)" kind="flame" />
          <Steam x={52.6} y={59.5} size={2.2} />
          <Steam x={43.4} y={60.5} size={2.6} delay={0.7} />
          <Steam x={56.4} y={61.2} size={2.6} delay={2.1} />
        </LivingPhoto>
        <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "linear-gradient(90deg,rgba(15,30,21,0.82) 0%,rgba(15,30,21,0.5) 55%,rgba(15,30,21,0.18) 100%)" }}></div>
        <div className="reveal" style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "56px clamp(16px,4vw,48px)", boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px" }}>
          <img src="/assets/17eb3b0248f2b7e6bd1d2ecf01d518e1.png" alt="" className="floaty" style={{ height: "54px", width: "auto", display: "block" }} />
          <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(40px,6.4vw,76px)", lineHeight: "0.98", fontWeight: "600", color: "#FFF8EC", maxWidth: "14ch" }}>More than stays. It's a lifestyle.</h2>
          <p style={{ margin: "0", fontSize: "18px", color: "#F4EBDA", maxWidth: "42ch" }}>Kigali living, thoughtfully curated.</p>
          <Link className="btn-gold" href="/stays" style={{ minHeight: "48px", fontSize: "15px" }}>Explore spaces</Link>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px) 0", boxSizing: "border-box" }}>
        <h2 className="reveal" style={{ margin: "0 0 32px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>From first look to moving in</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "20px" }}>
          <div className="reveal" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", padding: "28px" }}>
            <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "64px", lineHeight: "1", fontWeight: "600", color: "#C8A96B" }}>01</p>
            <h3 style={{ margin: "8px 0 6px", fontSize: "20px", fontWeight: "800", color: "#162A1E" }}>Discover</h3>
            <p style={{ margin: "0", color: "#5B6258" }}>Filter by area, property type and stay length, then swipe through every photo before you decide.</p>
          </div>
          <div className="reveal" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", padding: "28px" }}>
            <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "64px", lineHeight: "1", fontWeight: "600", color: "#C8A96B" }}>02</p>
            <h3 style={{ margin: "8px 0 6px", fontSize: "20px", fontWeight: "800", color: "#162A1E" }}>Enquire</h3>
            <p style={{ margin: "0", color: "#5B6258" }}>Open a space, send your enquiry in a tap, and the Hibare team will get back to you.</p>
          </div>
          <div className="reveal" style={{ background: "#162A1E", borderRadius: "24px", padding: "28px" }}>
            <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "64px", lineHeight: "1", fontWeight: "600", color: "#C8A96B" }}>03</p>
            <h3 style={{ margin: "8px 0 6px", fontSize: "20px", fontWeight: "800", color: "#FFF8EC" }}>Move in</h3>
            <p style={{ margin: "0", color: "#DDD3BE" }}>Price your move with the Hibare Movers calculator, then settle into your new space.</p>
          </div>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px) clamp(48px,7vw,88px)", boxSizing: "border-box" }}>
        <h2 className="reveal" style={{ margin: "0 0 32px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>The Hibare ecosystem</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "24px" }}>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div className="zoom"><img src="/assets/88a5dd9253a909190223b6e565389db4.jpg" alt="A Hibare Movers team member beside a green Hibare Movers van" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} /></div>
            <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>HIBARE MOVERS</p>
              <h3 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "32px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Your next move, made easier.</h3>
              <p style={{ margin: "0", color: "#5B6258" }}>Pick a tricycle, van or big van and get a price by distance.</p>
              <Link className="btn" href="/movers">Price your move →</Link>
            </div>
          </div>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div className="zoom"><img src="/assets/7a4f30d4a68330d506772abad54ffc3f.jpg" alt="A creator filming a home tour on a phone gimbal" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} /></div>
            <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>HIBARE MUSE NETWORK</p>
              <h3 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "32px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Spaces worth sharing.</h3>
              <p style={{ margin: "0", color: "#5B6258" }}>Creators bringing spaces, places and experiences to life.</p>
              <Link className="btn" href="/muse">Meet the network →</Link>
            </div>
          </div>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "24px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div className="zoom"><img src="/assets/a8178d6843e8d8af7816fd9ad7896cbc.jpg" alt="A host handing keys to a new guest" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} /></div>
            <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>FOR PROPERTY OWNERS</p>
              <h3 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "32px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Own a property in Kigali?</h3>
              <p style={{ margin: "0", color: "#5B6258" }}>List it on Hibare and reach people looking for their next space.</p>
              <Link className="btn" href="/list-property">List a property →</Link>
            </div>
          </div>
        </div>
      </section>
    
    </div>
  );
}
