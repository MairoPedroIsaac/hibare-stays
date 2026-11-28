import Link from 'next/link';
import { Fragment } from 'react';

const offers = [
  { title: 'Luxury apartment bookings', text: 'Curated apartments and short-stay condominiums.' },
  { title: 'Boutique hotel partnerships', text: 'Hand-picked boutique hotels in our network.' },
  { title: 'Personalised concierge', text: 'A helpful hand before and during your stay.' },
  { title: 'Event and romantic setups', text: 'Special moments, set up with care.' },
  { title: 'Lifestyle upsells', text: 'In-house chefs, drivers, photoshoots, spa services and curated city tours such as "Romantic Kigali", "Art & Culture Trail" and "Muses\' Favorite Spots".' },
  { title: 'Curated meals', text: 'Meals or meal plans, daily or weekly.' },
];
const serve = ['Digital nomads', 'Diaspora travellers', 'Honeymooners', 'Young professionals', 'Lifestyle tourists', 'Luxury content creators', 'Local professionals seeking premium living'].map((label) => ({ label }));
const apart = [
  { title: 'Muse-led marketing', text: 'Lifestyle ambassadors bring bookings to life.' },
  { title: 'Curated only', text: 'We handpick every space.' },
  { title: 'TikTok-first strategy', text: 'We market where your audience lives.' },
  { title: 'Lifestyle add-ons', text: 'From chefs to spa experiences.' },
  { title: 'Scalable model', text: 'Built to expand beyond Rwanda.' },
].map((a, i) => ({ num: '0' + (i + 1), ...a }));
const muses = [
  { title: 'Authentic storytellers', text: 'Elegant and creative voices who embody African luxury.' },
  { title: 'A hostess of the experience', text: 'They welcome guests into the Hibare lifestyle.' },
  { title: 'A personality', text: 'Part TV presenter, part influencer.' },
  { title: 'A soft-seller', text: 'Inviting, never pushy. Stories do the selling.' },
];
const value = [
  { title: 'Premium content', text: 'High-quality content creation in premium locations.' },
  { title: 'Revenue opportunities', text: 'Earn through bookings, brand deals and affiliate partnerships.' },
  { title: 'Growth', text: 'Professional development and exposure.' },
];
const steps = [
  { num: '1', title: 'Content creation', text: 'Muses create high-end, lifestyle-driven content at Hibare properties.' },
  { num: '2', title: 'Engagement', text: "Content is shared on Hibare's official platform, driving bookings and brand interest." },
  { num: '3', title: 'Revenue sharing', text: 'Bookings and brand deals generate revenue, split between the agency and the Muses.' },
];

// Server component: the About page has no interactive state.
export default function AboutView() {
  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5" }}>
    
      <section style={{ position: "relative", background: "#162A1E", overflow: "hidden", minHeight: "clamp(420px,48vw,560px)", display: "flex", alignItems: "center" }}>
        <img className="hb-hero-img" src="/assets/564bef55032e8248729570398fdc4771.jpg" alt="Kigali at sunset, with the city and hills glowing in warm light" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", display: "block" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "linear-gradient(90deg,rgba(15,30,21,0.88) 0%,rgba(15,30,21,0.6) 55%,rgba(15,30,21,0.3) 100%)" }}></div>
        <div style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "56px clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
          <p className="rise d1" style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#E6C27A" }}>ABOUT HIBARE</p>
          <h1 className="rise d2" style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(46px,7.4vw,88px)", lineHeight: "0.96", fontWeight: "600", color: "#FFF8EC", maxWidth: "12ch" }}>That special place.</h1>
          <p className="rise d3" style={{ margin: "18px 0 0", fontSize: "19px", color: "#F4EBDA", maxWidth: "46ch" }}>In our language, Hibare means a special place, where style, comfort and culture come alive.</p>
        </div>
      </section>
    
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "clamp(48px,7vw,96px) clamp(16px,4vw,48px) clamp(24px,4vw,48px)", boxSizing: "border-box", textAlign: "center" }}>
        <p className="reveal" style={{ margin: "0 auto", fontFamily: "var(--font-serif)", fontSize: "clamp(28px,4vw,46px)", lineHeight: "1.1", fontWeight: "600", color: "#162A1E", maxWidth: "26ch" }}>Hibare is more than a name. It's a feeling. A moment. A curated experience.</p>
        <p className="reveal" style={{ margin: "22px auto 0", fontSize: "17px", color: "#5B6258", maxWidth: "60ch" }}>Hibare is a modern lifestyle brand redefining hospitality in Rwanda and beyond. We offer curated luxury apartment stays, and we build a platform where rising digital voices can thrive.</p>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(16px,4vw,48px) clamp(48px,7vw,88px)", boxSizing: "border-box" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: "24px" }}>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(24px,3vw,36px)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>OUR APPROACH · 1</p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "38px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Hibare Stays</h2>
            <p style={{ margin: "0", color: "#5B6258" }}>A luxury real estate booking agency with high-touch, influencer-style marketing.</p>
            <Link className="btn" href="/stays">Browse stays</Link>
          </div>
          <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(24px,3vw,36px)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>OUR APPROACH · 2</p>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "38px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Hibare Muse Agency</h2>
            <p style={{ margin: "0", color: "#5B6258" }}>We manage, develop and elevate the next generation of lifestyle influencers through real-world experiences, creative campaigns and brand collaborations.</p>
            <Link className="btn" href="/muse">Meet the Muse Network</Link>
          </div>
        </div>
      </section>
    
      <section style={{ background: "#162A1E", color: "#F5EADC" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 56px" }}>
            <div className="reveal zoom" style={{ flex: "1 1 360px", borderRadius: "28px" }}><img src="/assets/2f8d34bec14243bc6cf104f7fade71e1.jpg" alt="A bright, warmly furnished Hibare apartment living room" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
            <div className="reveal" style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#C8A96B" }}>1 · HIBARE STAYS</p>
              <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(38px,5vw,60px)", lineHeight: "0.98", fontWeight: "600", color: "#FFF8EC" }}>More than stays. It's a lifestyle.</h2>
              <p style={{ margin: "0", color: "#DDD3BE", maxWidth: "50ch" }}>Hibare Stays is a premium hospitality booking agency redefining the travel experience in Rwanda and beyond. We connect modern explorers, digital nomads and stylish tourists to curated luxury apartments, boutique hotels and short-stay condominiums, with immersive visuals, effortless bookings and elegant touches.</p>
              <p style={{ margin: "0", fontWeight: "700", color: "#FFF8EC" }}>Hibare isn't just about where you stay. It's about how you live while you're there.</p>
            </div>
          </div>
    
          <div style={{ marginTop: "clamp(36px,5vw,64px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "20px" }}>
            <div className="reveal" style={{ background: "#1B3426", border: "1px solid #2A4434", borderRadius: "24px", padding: "28px" }}>
              <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#C8A96B" }}>MISSION</p>
              <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "26px", lineHeight: "1.15", fontWeight: "600", color: "#FFF8EC" }}>To elevate the African short-stay experience through storytelling, service and style, one curated space at a time.</p>
            </div>
            <div className="reveal" style={{ background: "#1B3426", border: "1px solid #2A4434", borderRadius: "24px", padding: "28px" }}>
              <p style={{ margin: "0 0 8px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#C8A96B" }}>VISION</p>
              <p style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "26px", lineHeight: "1.15", fontWeight: "600", color: "#FFF8EC" }}>To become Africa's most iconic lifestyle hospitality platform, where culture meets comfort and elegance is the standard.</p>
            </div>
          </div>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(16px,4vw,48px) 0", boxSizing: "border-box" }}>
        <h2 className="reveal" style={{ margin: "0 0 8px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>What we offer</h2>
        <p className="reveal" style={{ margin: "0 0 28px", color: "#5B6258" }}>Everything around a stay, handled with care.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: "16px" }}>
          {offers.map((o, oIndex) => (<Fragment key={oIndex}>
            <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "20px", padding: "22px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <h3 style={{ margin: "0", fontSize: "18px", fontWeight: "800", color: "#162A1E" }}>{o.title}</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#5B6258" }}>{o.text}</p>
            </div>
          </Fragment>))}
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px) 0", boxSizing: "border-box", display: "flex", flexWrap: "wrap", gap: "32px 56px" }}>
        <div style={{ flex: "1 1 340px" }}>
          <h2 className="reveal" style={{ margin: "0 0 20px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>Who we serve</h2>
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {serve.map((w, wIndex) => (<Fragment key={wIndex}>
              <span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: "#FFFCF6", border: "1px solid #D9CCB2", fontSize: "15px", fontWeight: "600", color: "#162A1E" }}>{w.label}</span>
            </Fragment>))}
          </div>
        </div>
        <div className="reveal zoom" style={{ flex: "1 1 340px", borderRadius: "28px" }}><img src="/assets/7df5fe975e19f904347401f72df00d52.jpg" alt="A Hibare apartment balcony at sunset overlooking Kigali" style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} /></div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(16px,4vw,48px) clamp(56px,8vw,104px)", boxSizing: "border-box" }}>
        <h2 className="reveal" style={{ margin: "0 0 28px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>What sets us apart</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: "16px" }}>
          {apart.map((a, aIndex) => (<Fragment key={aIndex}>
            <div className="reveal lcard" style={{ background: "#162A1E", color: "#F5EADC", borderRadius: "22px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ fontSize: "12px", fontWeight: "800", letterSpacing: "0.14em", color: "#C8A96B" }}>{a.num}</span>
              <h3 style={{ margin: "0", fontSize: "19px", fontWeight: "800", color: "#FFF8EC" }}>{a.title}</h3>
              <p style={{ margin: "0", fontSize: "15px", color: "#DDD3BE" }}>{a.text}</p>
            </div>
          </Fragment>))}
        </div>
      </section>
    
      <section style={{ background: "#EFE4CE" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "32px 56px" }}>
            <div className="reveal" style={{ flex: "1 1 380px", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px" }}>
              <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>2 · HIBARE MUSE AGENCY</p>
              <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(38px,5vw,60px)", lineHeight: "0.98", fontWeight: "600", color: "#162A1E" }}>Influence the lifestyle. Curate the experience.</h2>
              <p style={{ margin: "0", color: "#3F4A41", maxWidth: "50ch" }}>We are a modern influencer management platform for elegant storytellers who are redefining luxury in Africa. We offer brand partnerships, curated experiences and a revenue-sharing model. Hibare Stays is the platform where our Muses showcase curated high-end stays in Rwanda and beyond.</p>
            </div>
            <div className="reveal zoom" style={{ flex: "1 1 340px", borderRadius: "28px" }}><img src="/assets/7a4f30d4a68330d506772abad54ffc3f.jpg" alt="A creator filming a home tour on a phone gimbal" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
          </div>
    
          <h3 className="reveal" style={{ margin: "clamp(40px,6vw,72px) 0 16px", fontSize: "14px", fontWeight: "800", letterSpacing: "0.14em", color: "#7A5F26" }}>WHO THE MUSES ARE</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: "16px" }}>
            {muses.map((m, mIndex) => (<Fragment key={mIndex}>
              <div className="reveal lcard" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "20px", padding: "22px" }}>
                <h4 style={{ margin: "0 0 6px", fontSize: "18px", fontWeight: "800", color: "#162A1E" }}>{m.title}</h4>
                <p style={{ margin: "0", fontSize: "15px", color: "#5B6258" }}>{m.text}</p>
              </div>
            </Fragment>))}
          </div>
    
          <h3 className="reveal" style={{ margin: "clamp(40px,6vw,72px) 0 16px", fontSize: "14px", fontWeight: "800", letterSpacing: "0.14em", color: "#7A5F26" }}>WHAT MUSES GET</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "16px" }}>
            {value.map((v, vIndex) => (<Fragment key={vIndex}>
              <div className="reveal" style={{ background: "#162A1E", color: "#F5EADC", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <h4 style={{ margin: "0", fontSize: "18px", fontWeight: "800", color: "#FFF8EC" }}>{v.title}</h4>
                <p style={{ margin: "0", fontSize: "15px", color: "#DDD3BE" }}>{v.text}</p>
              </div>
            </Fragment>))}
          </div>
    
          <h3 className="reveal" style={{ margin: "clamp(40px,6vw,72px) 0 16px", fontSize: "14px", fontWeight: "800", letterSpacing: "0.14em", color: "#7A5F26" }}>HOW IT WORKS</h3>
          <ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,260px),1fr))", gap: "16px" }}>
            {steps.map((st, stIndex) => (<Fragment key={stIndex}>
              <li className="reveal" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#162A1E", color: "#E6C27A", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "800" }}>{st.num}</span>
                <h4 style={{ margin: "0", fontSize: "18px", fontWeight: "800", color: "#162A1E" }}>{st.title}</h4>
                <p style={{ margin: "0", fontSize: "15px", color: "#5B6258" }}>{st.text}</p>
              </li>
            </Fragment>))}
          </ol>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(48px,7vw,88px) clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
        <div className="reveal" style={{ position: "relative", overflow: "hidden", background: "#162A1E", color: "#F5EADC", borderRadius: "28px", padding: "clamp(28px,5vw,56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px 32px" }}>
          <div style={{ maxWidth: "560px" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,54px)", lineHeight: "1", fontWeight: "600", color: "#FFF8EC" }}>Find your place, or share one.</h2>
            <p style={{ margin: "10px 0 0", color: "#DDD3BE" }}>Stay with us, list your space, or join the creators telling Kigali's story.</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link className="btn-gold" href="/stays" style={{ minHeight: "48px", fontSize: "15px" }}>Browse stays</Link>
            <Link className="btn-line" href="/list-property" style={{ minHeight: "48px", fontSize: "15px", borderColor: "#C8A96B", color: "#F5EADC" }}>List a Property</Link>
            <Link className="btn-line" href="/muse" style={{ minHeight: "48px", fontSize: "15px", borderColor: "#C8A96B", color: "#F5EADC" }}>Join the Muses</Link>
          </div>
        </div>
      </section>
    
    </div>
  );
}
