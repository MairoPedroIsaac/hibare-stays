'use client';

import { Fragment, useState, type ChangeEvent, type CSSProperties } from 'react';
import { USD_RWF } from '@/data/listings';
import { AREAS, RATES, estimateKm, quote, type Vehicle } from '@/data/movers';
import { bookMove } from '@/app/movers/actions';
import { clearDraft, useDraft } from '@/lib/useDraft';

const DRAFT_KEY = 'hibare:movers';

const VEHICLES: { key: Vehicle; name: string; blurb: string; img: string; alt: string }[] = [
  { key: 'van', name: 'Van', blurb: 'For apartments, bulky furniture and longer routes.', img: '/assets/88a5dd9253a909190223b6e565389db4.jpg', alt: 'A green Hibare Movers van with its doors open' },
  { key: 'truck', name: 'Big van (open back)', blurb: 'For full households, large furniture and long hauls.', img: '/assets/09cac8b7f9675cdeda72c7e194c60465.png', alt: 'A green Hibare Movers open-back truck loaded with a sofa, mattress, wardrobe and boxes, with two movers beside it' },
  { key: 'tricycle', name: 'Tricycle', blurb: 'For smaller loads, rooms and narrow streets.', img: '/assets/c3efb24feec30f7d5536aaef61e6cd55.jpg', alt: 'A Hibare Movers tricycle loaded with mattresses' },
];

const lookOn: CSSProperties = { border: '3px solid #162A1E', boxShadow: '0 12px 28px rgba(22,42,30,0.18)' };
const lookOff: CSSProperties = { border: '3px solid #E3D8C3' };

const money = (n: number) => 'RWF ' + Math.round(n).toLocaleString('en-US');
const usd = (n: number) => '≈ $' + (Math.round((n / USD_RWF) * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function MoversView() {
  const [vehicle, setVehicle] = useState<Vehicle>('van');
  const [from, setFromState] = useState('Kiyovu');
  const [to, setToState] = useState('Kacyiru');
  const [manual, setManual] = useState(false);
  const [kmManual, setKmManual] = useState(8);
  const [form, setFormState] = useState({ name: '', phone: '', date: '' });
  const [booked, setBooked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useDraft(
    DRAFT_KEY,
    { ...form, vehicle, from, to, manual, kmManual },
    (d) => {
      setFormState((f) => ({ name: d.name ?? f.name, phone: d.phone ?? f.phone, date: d.date ?? f.date }));
      if (d.vehicle && d.vehicle in RATES) setVehicle(d.vehicle as Vehicle);
      if (d.from && d.from in AREAS) setFromState(d.from);
      if (d.to && d.to in AREAS) setToState(d.to);
      if (d.manual !== undefined) setManual(d.manual);
      if (d.kmManual !== undefined && d.kmManual >= 1 && d.kmManual <= 60) setKmManual(d.kmManual);
    },
    !booked,
  );
  const enc = encodeURIComponent;

  const est = estimateKm(from, to);
  const km = manual ? kmManual : est;
  const { rate, chargeKm, distCost, total } = quote(vehicle, km);
  const vName = vehicle === 'van' ? 'Van' : vehicle === 'truck' ? 'Big van (open back)' : 'Tricycle';

  const vehicles = VEHICLES.map((v) => ({
    ...v,
    rateText: money(RATES[v.key].perKm) + ' per km · base ' + money(RATES[v.key].base),
    rateUsd: usd(RATES[v.key].perKm) + ' per km · base ' + usd(RATES[v.key].base),
    pressed: vehicle === v.key,
    look: vehicle === v.key ? lookOn : lookOff,
    pick: () => setVehicle(v.key),
  }));

  const setForm = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) => setFormState((f) => ({ ...f, [k]: e.target.value }));

  const mailto = 'mailto:Hibarestays@gmail.com?subject=' + enc('Moving booking: ' + from + ' to ' + to) + '&body=' + enc(
    'Hello Hibare Movers,\n\nI would like to book a move.\n\nVehicle: ' + vName +
    '\nFrom: ' + from + '\nTo: ' + to +
    '\nDistance: ' + km + ' km (' + (manual ? 'entered by me' : 'estimated') + ')' +
    '\nQuote: ' + money(total) +
    '\nMoving date: ' + form.date +
    '\nName: ' + form.name +
    '\nWhatsApp: ' + form.phone,
  );

  const isVan = vehicle === 'van';
  const isTrike = vehicle === 'tricycle';
  const isTruck = vehicle === 'truck';
  const totalUsd = usd(total);
  const areas = Object.keys(AREAS).map((name) => ({ name }));
  const setFrom = (e: ChangeEvent<HTMLSelectElement>) => setFromState(e.target.value);
  const setTo = (e: ChangeEvent<HTMLSelectElement>) => setToState(e.target.value);
  const estText = '~' + est + ' km';
  const toggleManual = () => {
    if (!manual) setKmManual(Math.max(1, Math.round(est)));
    setManual(!manual);
  };
  const setKm = (e: ChangeEvent<HTMLInputElement>) => setKmManual(Number(e.target.value));
  const { name, phone, date } = form;
  const setName = setForm('name');
  const setPhone = setForm('phone');
  const setDate = setForm('date');
  const rows = [
    { label: 'Vehicle', value: vName },
    { label: 'Distance', value: km + ' km' },
    { label: 'Rate', value: money(rate.perKm) + ' × ' + chargeKm + ' km = ' + money(distCost) },
    { label: 'Base fee', value: money(rate.base) },
  ];
  const totalText = money(total);
  const markBooked = async () => {
    if (busy) return;
    setErr('');
    if (!form.name.trim() || !form.phone.trim()) {
      setErr('Please add your name and WhatsApp number above.');
      return;
    }
    setBusy(true);
    const res = await bookMove({ vehicle, from, to, km, manual, name: form.name, phone: form.phone, date: form.date });
    setBusy(false);
    if (res.ok) { setBooked(true); clearDraft(DRAFT_KEY); }
    else setErr(res.error);
  };

  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5" }}>
    
      <section style={{ position: "relative", background: "#162A1E", overflow: "hidden", minHeight: "clamp(380px,44vw,500px)", display: "flex", alignItems: "center" }}>
        <img className="hb-hero-img" src="/assets/88a5dd9253a909190223b6e565389db4.jpg" alt="A smiling Hibare Movers team member beside a green Hibare Movers van" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", display: "block" }} />
        <div aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", background: "linear-gradient(90deg,rgba(15,30,21,0.86) 0%,rgba(15,30,21,0.6) 55%,rgba(15,30,21,0.3) 100%)" }}></div>
        <div style={{ position: "relative", width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "48px clamp(16px,4vw,48px) 96px", boxSizing: "border-box" }}>
          <p className="rise d1" style={{ margin: "0 0 12px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#E6C27A" }}>HIBARE MOVERS</p>
          <h1 className="rise d2" style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(46px,7.4vw,88px)", lineHeight: "0.96", fontWeight: "600", color: "#FFF8EC", maxWidth: "12ch" }}>Your next move, made easier.</h1>
          <p className="rise d3" style={{ margin: "16px 0 0", fontSize: "18px", color: "#F4EBDA", maxWidth: "44ch" }}>Pick a tricycle, van or big open-back van, set your route and see your price straight away.</p>
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
        <div style={{ position: "relative", marginTop: "-56px", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "28px" }}>
    
          <div style={{ flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
    
            <div className="rise d3" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(20px,3vw,32px)", boxShadow: "0 14px 40px rgba(22,42,30,0.12)" }}>
              <p style={{ margin: "0 0 4px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>STEP 1</p>
              <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-serif)", fontSize: "36px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Choose your vehicle</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: "14px" }}>
                {vehicles.map((v, vIndex) => (<Fragment key={vIndex}>
                  <button type="button" className="vcard" onClick={v.pick} aria-pressed={v.pressed} style={{ textAlign: "left", padding: "0", borderRadius: "20px", overflow: "hidden", cursor: "pointer", background: "#FFFCF6", font: "inherit", color: "#17211A", ...v.look }}>
                    <img src={v.img} alt={v.alt} style={{ width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }} />
                    <span style={{ display: "flex", flexDirection: "column", gap: "4px", padding: "14px 16px 16px" }}>
                      <span style={{ fontSize: "20px", fontWeight: "800", color: "#162A1E" }}>{v.name}</span>
                      <span style={{ fontSize: "14px", color: "#5B6258" }}>{v.blurb}</span>
                      <span style={{ fontSize: "14px", fontWeight: "800", color: "#7A5F26", marginTop: "4px" }}>{v.rateText}</span>
                      <span style={{ fontSize: "13px", color: "#5B6258" }}>{v.rateUsd}</span>
                    </span>
                  </button>
                </Fragment>))}
              </div>
            </div>
    
            <div className="reveal" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(20px,3vw,32px)" }}>
              <p style={{ margin: "0 0 4px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>STEP 2</p>
              <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-serif)", fontSize: "36px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Set your route</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="m-from" className="lbl">Moving from</label>
                  <select id="m-from" className="fld" value={from} onChange={setFrom}>
                    {areas.map((a, aIndex) => (<Fragment key={aIndex}><option value={a.name}>{a.name}</option></Fragment>))}
                  </select>
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="m-to" className="lbl">Moving to</label>
                  <select id="m-to" className="fld" value={to} onChange={setTo}>
                    {areas.map((a, aIndex) => (<Fragment key={aIndex}><option value={a.name}>{a.name}</option></Fragment>))}
                  </select>
                </div>
              </div>
              <p style={{ margin: "14px 0 0", fontSize: "15px", color: "#2F3A32" }}>Estimated road distance: <strong style={{ color: "#162A1E" }}>{estText}</strong></p>
    
              <label style={{ marginTop: "12px", minHeight: "44px", display: "flex", alignItems: "center", gap: "12px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>
                <input type="checkbox" checked={manual} onChange={toggleManual} style={{ width: "20px", height: "20px", accentColor: "#162A1E" }} />
                I'll enter the distance myself
              </label>
              {manual && (<>
                <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="m-km" className="lbl">Distance: {kmManual} km</label>
                  <input id="m-km" type="range" min="1" max="60" step="1" value={kmManual} onChange={setKm} />
                </div>
              </>)}
            </div>
    
            <div className="reveal" style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(20px,3vw,32px)" }}>
              <p style={{ margin: "0 0 4px", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>STEP 3</p>
              <h2 style={{ margin: "0 0 16px", fontFamily: "var(--font-serif)", fontSize: "36px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>Your details</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="m-name" className="lbl">Your name</label>
                  <input id="m-name" className="fld" type="text" autoComplete="name" value={name} onChange={setName} />
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="m-phone" className="lbl">WhatsApp number</label>
                  <input id="m-phone" className="fld" type="tel" autoComplete="tel" value={phone} onChange={setPhone} />
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="m-date" className="lbl">Moving date</label>
                  <input id="m-date" className="fld" type="date" value={date} onChange={setDate} />
                </div>
              </div>
            </div>
          </div>
    
          <aside style={{ flex: "1 1 340px", maxWidth: "460px", boxSizing: "border-box", position: "sticky", top: "88px", background: "#162A1E", color: "#F5EADC", borderRadius: "28px", padding: "clamp(22px,3vw,30px)", boxShadow: "0 18px 48px rgba(15,30,21,0.3)" }}>
            <p style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#C8A96B" }}>YOUR QUOTE</p>
            <h2 style={{ margin: "6px 0 4px", fontFamily: "var(--font-serif)", fontSize: "34px", lineHeight: "1", fontWeight: "700", color: "#FFF8EC" }}>{from} → {to}</h2>
    
            <div aria-hidden="true" style={{ position: "relative", height: "60px", margin: "14px 0 6px" }}>
              <svg width="100%" height="60" style={{ position: "absolute", left: "0", top: "0" }}>
                <line x1="0" y1="52" x2="100%" y2="52" stroke="#4A6354" strokeWidth="3" strokeLinecap="round" />
                <line className="dashline" x1="0" y1="52" x2="100%" y2="52" stroke="#C8A96B" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 18" />
                <circle cx="6" cy="52" r="6" fill="#C8A96B" />
              </svg>
              <div className="drive">
                {isVan && (<>
                  <svg width="64" height="50" viewBox="0 0 64 50" fill="none" stroke="#F5EADC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="8" width="40" height="28" rx="3" />
                    <path d="M42 16h12l8 10v10H42z" />
                    <circle cx="16" cy="40" r="6" fill="#162A1E" />
                    <circle cx="50" cy="40" r="6" fill="#162A1E" />
                  </svg>
                </>)}
                {isTruck && (<>
                  <svg width="64" height="50" viewBox="0 0 64 50" fill="none" stroke="#F5EADC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 34V22h28v12" />
                    <path d="M2 22l4-8M30 22l-4-8M2 14h24" />
                    <path d="M30 18h14l8 10v8H30z" />
                    <circle cx="12" cy="40" r="6" fill="#162A1E" />
                    <circle cx="22" cy="40" r="6" fill="#162A1E" />
                    <circle cx="46" cy="40" r="6" fill="#162A1E" />
                  </svg>
                </>)}
                {isTrike && (<>
                  <svg width="64" height="50" viewBox="0 0 64 50" fill="none" stroke="#F5EADC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="14" width="32" height="22" rx="3" />
                    <path d="M34 22h12l8 12" />
                    <circle cx="12" cy="40" r="6" fill="#162A1E" />
                    <circle cx="28" cy="40" r="6" fill="#162A1E" />
                    <circle cx="54" cy="40" r="6" fill="#162A1E" />
                  </svg>
                </>)}
              </div>
            </div>
    
            <div style={{ display: "flex", flexDirection: "column", gap: "0", marginTop: "8px" }}>
              {rows.map((r, rIndex) => (<Fragment key={rIndex}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "12px 0", borderBottom: "1px solid #2A4434", fontSize: "15px" }}>
                  <span style={{ color: "#DDD3BE" }}>{r.label}</span>
                  <span style={{ fontWeight: "700", color: "#FFF8EC", textAlign: "right" }}>{r.value}</span>
                </div>
              </Fragment>))}
            </div>
    
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", marginTop: "18px" }}>
              <span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "0.08em", color: "#C8A96B" }}>TOTAL</span>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(40px,5vw,54px)", lineHeight: "1", fontWeight: "700", color: "#FFF8EC" }}>{totalText}</span>
            </div>
            <p style={{ margin: "4px 0 0", textAlign: "right", fontSize: "14px", color: "#C9BFA8" }}>{totalUsd}</p>
            <p style={{ margin: "8px 0 18px", fontSize: "13px", color: "#C9BFA8" }}>Fixed rate per km plus a base fee. Distances are estimates by road, and Hibare Movers confirms your final price when you book.</p>
    
            <button type="button" onClick={markBooked} disabled={busy || booked} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", borderRadius: "999px", border: "0", background: "#C8A96B", color: "#162A1E", font: "inherit", fontSize: "16px", fontWeight: "800", cursor: busy || booked ? "default" : "pointer", opacity: busy ? 0.7 : 1 }}>{booked ? 'Move booked' : busy ? 'Booking…' : 'Book this move'}</button>
            {booked && (<>
              <p style={{ margin: "12px 0 0", fontSize: "14px", fontWeight: "600", color: "#E6C27A" }}>Thanks, {form.name.trim().split(' ')[0]}. Hibare Movers has your booking and will message you on WhatsApp to confirm the price and time.</p>
            </>)}
            {err && (<>
              <p role="alert" style={{ margin: "12px 0 0", fontSize: "14px", fontWeight: "600", color: "#F2B8A0" }}>{err} <a href={mailto} style={{ color: "#E6C27A" }}>Or email us instead</a>.</p>
            </>)}
          </aside>
    
        </div>
      </section>
    
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(56px,8vw,104px) clamp(16px,4vw,48px)", boxSizing: "border-box" }}>
        <h2 className="reveal" style={{ margin: "0 0 28px", fontFamily: "var(--font-serif)", fontSize: "clamp(34px,4.6vw,52px)", lineHeight: "1", fontWeight: "600", color: "#162A1E" }}>On the road with Hibare Movers</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "20px" }}>
          <div className="reveal zoom" style={{ borderRadius: "24px" }}><img src="/assets/c3efb24feec30f7d5536aaef61e6cd55.jpg" alt="A Hibare Movers crew member steadying a mattress on a loaded tricycle truck on a residential street" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
          <div className="reveal zoom" style={{ borderRadius: "24px" }}><img src="/assets/6169b73a506aecf1afb1948bf368dad2.jpg" alt="Hibare Movers team carrying branded boxes on a trolley while a colleague cleans a modern kitchen" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
          <div className="reveal zoom" style={{ borderRadius: "24px" }}><img src="/assets/88a5dd9253a909190223b6e565389db4.jpg" alt="A Hibare Movers team member smiling while loading a mattress into a van" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} /></div>
        </div>
      </section>
    
    </div>
  );
}
