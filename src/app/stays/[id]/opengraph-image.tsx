import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPublishedListing, getPublishedSlugs } from '@/lib/properties';
import { C, OG_SIZE, asJpeg, brandImages, ogFonts } from '@/og/brand';

export const alt = 'A space on Hibare Stays in Kigali';
export const size = OG_SIZE;
export const contentType = 'image/jpeg';

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((id) => ({ id }));
}

/** The cover photo as a data URL: local photos from /public, Cloudinary photos as a 1200x630 JPEG. */
async function coverPhoto(url: string | undefined): Promise<string | null> {
  if (!url) return null;
  try {
    if (url.startsWith('/assets/') && /\.(jpe?g|png)$/i.test(url)) {
      const buf = await readFile(join(process.cwd(), 'public', url));
      return `data:image/${url.toLowerCase().endsWith('.png') ? 'png' : 'jpeg'};base64,${buf.toString('base64')}`;
    }
    if (url.includes('res.cloudinary.com')) {
      const jpg = url.replace(/\/image\/upload\/(f_auto,q_auto,c_limit,w_1800\/)?/, '/image/upload/f_jpg,q_80,c_fill,g_auto,w_1200,h_630/');
      const r = await fetch(jpg);
      if (!r.ok) return null;
      return `data:image/jpeg;base64,${Buffer.from(await r.arrayBuffer()).toString('base64')}`;
    }
  } catch {}
  return null;
}

// Each listing's link preview: its own photo, with the name, area and price big enough to read on a phone.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [fonts, img, listing] = await Promise.all([ogFonts(), brandImages(), getPublishedListing(id)]);
  const photo = (await coverPhoto(listing?.photos[0])) ?? img.sunset;

  const title = listing?.title ?? 'Find a place to call yours.';
  const details = listing ? [listing.place, listing.beds === 'Studio' ? 'Studio' : `${listing.beds} bed`, listing.furnished].join(' · ') : 'Stays · Rentals · Movers in Kigali';
  const titleSize = title.length > 26 ? 76 : 92;

  return asJpeg(new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: C.ink }}>
        <img src={photo} alt="" width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, objectFit: 'cover' }} />
        {/* Darker at the bottom and top so the text and logo read clearly on any photo. */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, display: 'flex', background: 'linear-gradient(180deg, rgba(15,30,21,0.72) 0%, rgba(15,30,21,0.15) 26%, rgba(15,30,21,0.40) 46%, rgba(15,30,21,0.88) 70%, rgba(15,30,21,0.97) 100%)' }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '52px 64px 56px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <img src={img.mark} alt="" width={58} height={51} />
              <img src={img.word} alt="" width={208} height={32} />
            </div>
            {listing && (
              <div style={{ display: 'flex', padding: '10px 20px', borderRadius: 999, background: 'rgba(15,30,21,0.75)', border: `2px solid ${C.gold}`, fontFamily: 'Sans', fontWeight: 800, fontSize: 24, color: C.goldLight, letterSpacing: 1 }}>
                {listing.typeLabel.toUpperCase()} · KIGALI
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 40 }}>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ display: 'flex', fontFamily: 'Serif', fontWeight: 700, fontSize: titleSize, lineHeight: 0.95, color: C.cream, letterSpacing: -0.5 }}>{title}</div>
              <div style={{ display: 'flex', marginTop: 18, fontFamily: 'Sans', fontWeight: 800, fontSize: 32, color: 'rgba(255,248,236,0.92)' }}>{details}</div>
            </div>
            {listing && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '18px 28px', borderRadius: 24, background: C.gold }}>
                <div style={{ display: 'flex', fontFamily: 'Sans', fontWeight: 800, fontSize: 56, lineHeight: 1, color: C.green }}>{listing.price}</div>
                <div style={{ display: 'flex', marginTop: 6, fontFamily: 'Sans', fontWeight: 800, fontSize: 24, color: C.green }}>{listing.unit.replace('/ ', 'per ')}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  ));
}
