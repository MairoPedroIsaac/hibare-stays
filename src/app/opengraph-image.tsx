import { ImageResponse } from 'next/og';
import { C, OG_SIZE, asJpeg, brandImages, ogFonts } from '@/og/brand';

export const alt = 'Hibare: find a place to call yours in Kigali. Stays, rentals and movers.';
export const size = OG_SIZE;
export const contentType = 'image/jpeg';

// The default link preview for every page that doesn't have its own.
export default async function Image() {
  const [fonts, img] = await Promise.all([ogFonts(), brandImages()]);
  return asJpeg(new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: C.ink }}>
        <img src={img.sunset} alt="" width={1200} height={638} style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 638, objectFit: 'cover' }} />
        {/* Deep green wash on the left so the words stay sharp, even as a small thumbnail. */}
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, display: 'flex', background: 'linear-gradient(90deg, rgba(15,30,21,0.96) 0%, rgba(15,30,21,0.88) 45%, rgba(15,30,21,0.25) 80%, rgba(15,30,21,0.05) 100%)' }} />
        <div style={{ position: 'absolute', left: 0, top: 620, width: 1200, height: 10, display: 'flex', background: C.gold }} />

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px 70px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <img src={img.mark} alt="" width={74} height={65} />
            <img src={img.word} alt="" width={260} height={40} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: 'Serif', fontWeight: 700, fontSize: 124, lineHeight: 0.92, color: C.cream, letterSpacing: -1, width: 760 }}>
              Find a place to call yours.
            </div>
            <div style={{ display: 'flex', marginTop: 30, fontFamily: 'Sans', fontWeight: 800, fontSize: 34, color: C.goldLight, letterSpacing: 0.5 }}>
              Stays · Rentals · Movers in Kigali
            </div>
          </div>

          <div style={{ display: 'flex', fontFamily: 'Sans', fontWeight: 700, fontSize: 26, color: 'rgba(255,248,236,0.85)' }}>
            hibare-stays.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  ));
}
