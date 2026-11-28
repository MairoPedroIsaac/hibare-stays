import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { getPublishedListing, getPublishedSlugs } from '@/lib/properties';
import { OG_SIZE, asJpeg, brandImages, ogFonts } from '@/og/brand';
import { PreviewCard } from '@/og/card';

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

// Each listing's link preview: its own photo, with the name, area and price in the centre so they
// stay readable when WhatsApp crops it to a square.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [fonts, img, listing] = await Promise.all([ogFonts(), brandImages(), getPublishedListing(id)]);
  const photo = (await coverPhoto(listing?.photos[0])) ?? img.sunset;

  const card = listing
    ? {
        title: listing.title,
        sub: [listing.place, listing.beds === 'Studio' ? 'Studio' : `${listing.beds} bed`, listing.furnished].join(' · '),
        price: { amount: listing.price, unit: listing.unit.replace('/ ', 'per ') },
      }
    : { title: 'Find a place to call yours.', sub: 'Stays · Rentals · Movers · Kigali' };

  return asJpeg(new ImageResponse(<PreviewCard photo={photo} mark={img.mark} word={img.word} {...card} />, { ...size, fonts }));
}
