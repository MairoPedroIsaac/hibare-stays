'use client';

import Link from 'next/link';
import { Fragment, useState, type ChangeEvent, type CSSProperties } from 'react';
import type { Listing, PropertyType, StayType } from '@/data/listings';
import { submitProperty } from '@/app/list-property/actions';
import { uploadsReady } from '@/app/uploads/actions';
import { uploadPhotos } from '@/lib/uploadPhotos';
import { clearDraft, useDraft } from '@/lib/useDraft';

const DRAFT_KEY = 'hibare:list-property';

type ListForm = { name: string; phone: string; title: string; type: PropertyType; place: string; beds: string; baths: string; stay: StayType; price: string; furnished: string; desc: string };

const EMPTY: ListForm = { name: '', phone: '', title: '', type: 'apartment', place: '', beds: '1', baths: '1', stay: 'monthly', price: '', furnished: 'Furnished', desc: '' };
const AMENITY_NAMES = ['WiFi', 'Air conditioning', 'Equipped kitchen', 'Secure parking', 'Garden', 'Balcony', 'Backup power', 'Security'];
const TYPE_LABELS: Record<string, string> = { apartment: 'Apartment', villa: 'Villa', studio: 'Studio' };
const STAY_LABELS: Record<string, string> = { short: 'Short stay', monthly: 'Monthly', long: 'Long-term (12+ months)' };
const chipOn: CSSProperties = { border: '1.5px solid #162A1E', background: '#162A1E', color: '#FFF8EC' };
const chipOff: CSSProperties = { border: '1.5px solid #D9CDB4', background: '#FFFCF6', color: '#17211A' };

const newListingId = () => 'u' + Date.now();
const chosenOf = (amen: Record<string, boolean>) => AMENITY_NAMES.filter((a) => amen[a]);

export default function ListPropertyView() {
  const [f, setFormState] = useState<ListForm>(EMPTY);
  const [amen, setAmen] = useState<Record<string, boolean>>({});
  const [photos, setPhotos] = useState<string[]>([]);
  const [photoNames, setPhotoNames] = useState<string[]>([]);
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [uploaded, setUploaded] = useState<number | null>(null);
  const [photosSent, setPhotosSent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showErrState, setShowErr] = useState(false);
  const [last, setLast] = useState<Listing | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  useDraft(
    DRAFT_KEY,
    { ...f, amen: chosenOf(amen) },
    ({ amen: savedAmen, ...saved }) => {
      setFormState((s) => ({ ...s, ...saved }));
      if (Array.isArray(savedAmen)) setAmen(Object.fromEntries(savedAmen.filter((a) => AMENITY_NAMES.includes(a)).map((a) => [a, true])));
    },
    !submitted,
  );
  const enc = encodeURIComponent;

  const setF = (k: keyof ListForm) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setFormState((s) => ({ ...s, [k]: e.target.value }));
  const h = {
    name: setF('name'), phone: setF('phone'), title: setF('title'), type: setF('type'), place: setF('place'),
    beds: setF('beds'), baths: setF('baths'), stay: setF('stay'), price: setF('price'), furnished: setF('furnished'), desc: setF('desc'),
  };
  const amenityChips = AMENITY_NAMES.map((label) => ({
    label,
    onAttr: !!amen[label],
    look: amen[label] ? chipOn : chipOff,
    toggle: () => setAmen((s) => ({ ...s, [label]: !s[label] })),
  }));

  const missing: string[] = [];
  if (!f.name.trim()) missing.push('your name');
  if (!f.phone.trim()) missing.push('your WhatsApp number');
  if (!f.place) missing.push('a neighbourhood');
  if (!f.price.trim() || !(Number(f.price) > 0)) missing.push('a price');

  const chosen = AMENITY_NAMES.filter((a) => amen[a]);

  const submit = async () => {
    if (missing.length > 0) { setShowErr(true); return; }
    setSaving(true);
    setSaveError('');
    // Upload the photos first when uploads are switched on. If that fails, the listing is still
    // sent and the owner is offered the email option instead.
    let photoUrls: string[] = [];
    if (photoFiles.length && (await uploadsReady())) {
      try {
        setUploaded(0);
        photoUrls = await uploadPhotos(photoFiles, 'submission', setUploaded);
      } catch (err) {
        console.error(err);
      } finally {
        setUploaded(null);
      }
    }
    const result = await submitProperty({ ...f, amenities: chosen, photoNames, photoUrls });
    setSaving(false);
    if (!result.ok) { setSaveError(result.error); return; }
    setPhotosSent(photoUrls.length > 0 && photoUrls.length === photoFiles.length);
    clearDraft(DRAFT_KEY);
    const tl = TYPE_LABELS[f.type] || 'Property';
    const bedsTag = f.beds === 'Studio' ? 'STUDIO' : f.beds + ' BED';
    const listing: Listing = {
      id: newListingId(),
      isNew: true,
      tag: (f.furnished === 'Furnished' ? 'FURNISHED' : 'UNFURNISHED') + ' · ' + bedsTag,
      title: f.title.trim() || tl + ' in ' + f.place,
      place: f.place,
      type: f.type,
      typeLabel: tl,
      stay: f.stay,
      price: '$' + Number(f.price).toLocaleString('en-US'),
      unit: f.stay === 'short' ? '/ night' : '/ month',
      avail: 'New listing',
      tone: '#EAE0CC',
      beds: f.beds,
      baths: f.baths,
      furnished: f.furnished,
      minStay: f.stay === 'short' ? '1 night' : f.stay === 'monthly' ? '1 month' : '12 months',
      amenities: chosen.length ? chosen : ['Details to be confirmed'],
      desc: f.desc.trim() || 'Full details to be confirmed with the host.',
      photos: photos.slice(0, 4),
    };
    setSubmitted(true);
    setShowErr(false);
    setLast(listing);
  };

  const listLines = [
    'Hello Hibare team, I would like to list my property.',
    '',
    'Name: ' + f.name,
    'WhatsApp: ' + f.phone,
    'Property: ' + (last ? last.title : ''),
    'Type: ' + (TYPE_LABELS[f.type] || ''),
    'Neighbourhood: ' + f.place + ', Kigali',
    'Bedrooms: ' + f.beds + ' · Bathrooms: ' + f.baths,
    'Stay type: ' + (STAY_LABELS[f.stay] || ''),
    'Price: ' + (last ? last.price + ' ' + last.unit : ''),
    'Furnishing: ' + f.furnished,
    'Amenities: ' + (chosen.length ? chosen.join(', ') : 'to be confirmed'),
    'Description: ' + f.desc,
    '',
    'Photos attached: ' + (photoNames.length ? photoNames.join(', ') : 'to follow'),
  ];

  const fm = f;
  const showForm = !submitted;
  const showErr = showErrState && missing.length > 0;
  const missingText = missing.join(', ');
  const hasPhotos = photos.length > 0;
  const photoThumbs = photos.map((src, i) => ({ src, n: i + 1 }));
  const photoMsg = photos.length + (photos.length === 1 ? ' photo' : ' photos') + ' selected: ' + photoNames.join(', ');
  const onPhotos = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    setPhotos(files.map((file) => URL.createObjectURL(file)));
    setPhotoFiles(files);
    setPhotoNames(files.map((file) => file.name));
  };
  const lastSummary = last ? last.title + ' · ' + last.place + ', Kigali · ' + last.price + ' ' + last.unit : '';
  const listMail = 'mailto:Hibarestays@gmail.com?subject=' + enc('New property listing: ' + (last ? last.title : '')) + '&body=' + enc(listLines.join('\n'));
  const listAnother = () => {
    setSubmitted(false);
    setShowErr(false);
    setPhotos([]);
    setPhotoNames([]);
    setPhotoFiles([]);
    setPhotosSent(false);
    setAmen({});
    setLast(null);
    setFormState({ ...EMPTY, name: f.name, phone: f.phone });
  };

  return (
    <div style={{ background: "#F8F1E6", color: "#17211A", fontFamily: "var(--font-sans)", lineHeight: "1.5" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "clamp(40px,6vw,80px) clamp(16px,4vw,48px) clamp(56px,8vw,104px)", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: "40px 56px" }}>
    
        <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <p className="rise d1" style={{ margin: "0", fontSize: "12px", fontWeight: "700", letterSpacing: "0.14em", color: "#7A5F26" }}>FOR PROPERTY OWNERS</p>
          <h1 className="rise d2" style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "clamp(46px,6.6vw,80px)", lineHeight: "0.96", fontWeight: "600", color: "#162A1E", maxWidth: "11ch" }}>Own a property in Kigali?</h1>
          <p className="rise d3" style={{ margin: "0", fontSize: "17px", color: "#5B6258", maxWidth: "44ch" }}>List it on Hibare and reach people looking for their next space.</p>
          <div className="zoom rise d3" style={{ borderRadius: "28px" }}>
            <img src="/assets/a8178d6843e8d8af7816fd9ad7896cbc.jpg" alt="A smiling host handing over keys to a new guest at the door of a bright apartment" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }} />
          </div>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
            <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", fontWeight: "600", color: "#17211A" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: "2px" }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              Your space shown in a gallery that sells it
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", fontWeight: "600", color: "#17211A" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: "2px" }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              Enquiries sent to you by the Hibare team
            </li>
            <li style={{ display: "flex", gap: "12px", alignItems: "flex-start", fontSize: "16px", fontWeight: "600", color: "#17211A" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#162A1E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 auto", marginTop: "2px" }}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
              Movers and Muse creators in the same ecosystem
            </li>
          </ul>
        </div>
    
        <div className="rise d2" style={{ flex: "1 1 460px", minWidth: "0" }}>
          {showForm && (<>
            <div style={{ background: "#FFFCF6", border: "1px solid #E3D8C3", borderRadius: "28px", padding: "clamp(20px,3vw,32px)", boxSizing: "border-box", boxShadow: "0 14px 40px rgba(22,42,30,0.1)" }}>
              <h2 style={{ margin: "0 0 4px", fontFamily: "var(--font-serif)", fontSize: "38px", lineHeight: "1", fontWeight: "700", color: "#162A1E" }}>List a property</h2>
              <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#5B6258" }}>Fill in the details. Your listing appears on the Stays page as a preview straight away.</p>
    
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-name" className="lbl">Your name *</label>
                  <input id="lf-name" className="fld" type="text" autoComplete="name" value={fm.name} onChange={h.name} />
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-phone" className="lbl">WhatsApp number *</label>
                  <input id="lf-phone" className="fld" type="tel" autoComplete="tel" value={fm.phone} onChange={h.phone} />
                </div>
                <div style={{ flex: "1 1 100%", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-title" className="lbl">Listing title (optional)</label>
                  <input id="lf-title" className="fld" type="text" value={fm.title} onChange={h.title} />
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-type" className="lbl">Property type</label>
                  <select id="lf-type" className="fld" value={fm.type} onChange={h.type}>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="studio">Studio</option>
                  </select>
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-place" className="lbl">Neighbourhood *</label>
                  <select id="lf-place" className="fld" value={fm.place} onChange={h.place}>
                    <option value="">Choose an area</option>
                    <option value="Kiyovu">Kiyovu</option>
                    <option value="Kimihurura">Kimihurura</option>
                    <option value="Kacyiru">Kacyiru</option>
                    <option value="Nyarutarama">Nyarutarama</option>
                    <option value="Gishushu">Gishushu</option>
                  </select>
                </div>
                <div style={{ flex: "1 1 130px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-beds" className="lbl">Bedrooms</label>
                  <select id="lf-beds" className="fld" value={fm.beds} onChange={h.beds}>
                    <option value="Studio">Studio</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5+">5+</option>
                  </select>
                </div>
                <div style={{ flex: "1 1 130px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-baths" className="lbl">Bathrooms</label>
                  <select id="lf-baths" className="fld" value={fm.baths} onChange={h.baths}>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4+">4+</option>
                  </select>
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-stay" className="lbl">Stay type</label>
                  <select id="lf-stay" className="fld" value={fm.stay} onChange={h.stay}>
                    <option value="short">Short stay (per night)</option>
                    <option value="monthly">Monthly</option>
                    <option value="long">Long-term (12+ months)</option>
                  </select>
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-price" className="lbl">Price in USD *</label>
                  <input id="lf-price" className="fld" type="number" min="0" inputMode="numeric" value={fm.price} onChange={h.price} />
                </div>
                <div style={{ flex: "1 1 200px", display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label htmlFor="lf-furn" className="lbl">Furnishing</label>
                  <select id="lf-furn" className="fld" value={fm.furnished} onChange={h.furnished}>
                    <option value="Furnished">Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>
              </div>
    
              <p className="lbl" style={{ margin: "18px 0 8px" }}>Amenities</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {amenityChips.map((a, aIndex) => (<Fragment key={aIndex}>
                  <button type="button" className="chip" onClick={a.toggle} aria-pressed={a.onAttr} style={a.look}>{a.label}</button>
                </Fragment>))}
              </div>
    
              <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="lf-desc" className="lbl">Description</label>
                <textarea id="lf-desc" className="fld-text" rows={3} value={fm.desc} onChange={h.desc}></textarea>
              </div>
    
              <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <label htmlFor="lf-photos" className="lbl">Photos (up to 4)</label>
                <input id="lf-photos" type="file" accept="image/*" multiple onChange={onPhotos} />
                {hasPhotos && (<>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "4px" }}>
                    {photoThumbs.map((p, pIndex) => (<Fragment key={pIndex}>
                      <img src={p.src} alt={`Selected photo ${p.n}`} style={{ width: "84px", height: "64px", objectFit: "cover", borderRadius: "10px", display: "block", background: "#E8DFCB" }} />
                    </Fragment>))}
                  </div>
                  <p style={{ margin: "0", fontSize: "13px", color: "#5B6258" }}>{photoMsg}</p>
                </>)}
              </div>
    
              {showErr && (<>
                <p role="alert" style={{ margin: "18px 0 0", padding: "12px 14px", borderRadius: "12px", background: "#F6E3DA", color: "#7A2E14", fontSize: "14px", fontWeight: "700" }}>Please add: {missingText}.</p>
              </>)}
              {saveError && (
                <p role="alert" style={{ margin: "18px 0 0", padding: "12px 14px", borderRadius: "12px", background: "#F6E3DA", color: "#7A2E14", fontSize: "14px", fontWeight: "700" }}>{saveError}</p>
              )}
    
              <button type="button" className="btn" onClick={submit} disabled={saving} aria-busy={saving} style={{ marginTop: "20px", minHeight: "52px", width: "100%", fontSize: "16px", opacity: saving ? 0.7 : 1 }}>{uploaded !== null ? `Uploading photos ${uploaded} of ${photoFiles.length}…` : saving ? "Sending…" : "Submit my property"}</button>
            </div>
          </>)}
    
          {submitted && (<>
            <div style={{ background: "#162A1E", color: "#F5EADC", borderRadius: "28px", padding: "clamp(24px,3vw,36px)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px" }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#C8A96B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6.5" /></svg>
              <h2 style={{ margin: "0", fontFamily: "var(--font-serif)", fontSize: "40px", lineHeight: "1", fontWeight: "700", color: "#FFF8EC" }}>We&apos;ve got your property.</h2>
              <p style={{ margin: "0", fontSize: "16px", color: "#DDD3BE" }}>{lastSummary}</p>
              <p style={{ margin: "0", fontSize: "16px", color: "#F5EADC", fontWeight: "600" }}>{photosSent ? 'The Hibare team has your details and photos, and will review them before it goes live on Stays. We will message you on WhatsApp.' : 'The Hibare team has your details and will review them before publishing. One last step: email us your photos.'}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "4px" }}>
                {!photosSent && <a className="btn-gold" href={listMail} style={{ minHeight: "48px", fontSize: "15px" }}>Email my photos to Hibare</a>}
                <Link className="btn-light" href="/">Back to home</Link>
              </div>
              <button type="button" className="btn-line" onClick={listAnother} style={{ borderColor: "#C8A96B", color: "#F5EADC" }}>List another property</button>
            </div>
          </>)}
        </div>
    
      </div>
    </div>
  );
}
