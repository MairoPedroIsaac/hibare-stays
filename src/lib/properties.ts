import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/lib/db';
import { withRwf, type ListingWithRwf, type PropertyType, type StayType } from '@/data/listings';
import type { Prisma } from '@/generated/prisma/client';

/** Cache tag for everything that shows listings. Call revalidateTag(LISTINGS_TAG) after changing a property. */
export const LISTINGS_TAG = 'listings';

const withPhotos = { photos: { orderBy: { position: 'asc' } } } satisfies Prisma.PropertyInclude;
type PropertyRow = Prisma.PropertyGetPayload<{ include: typeof withPhotos }>;

const TYPE_LABELS: Record<string, string> = { APARTMENT: 'Apartment', VILLA: 'Villa', STUDIO: 'Studio' };

/** Turns a database row into the shape the pages use. */
function toListing(p: PropertyRow): ListingWithRwf {
  return withRwf({
    id: p.slug,
    featured: p.featured,
    tag: p.tag,
    title: p.title,
    place: p.neighbourhood,
    type: p.type.toLowerCase() as PropertyType,
    typeLabel: TYPE_LABELS[p.type] ?? 'Property',
    stay: p.stay.toLowerCase() as StayType,
    price: '$' + p.priceUsd.toLocaleString('en-US'),
    unit: p.stay === 'SHORT' ? '/ night' : '/ month',
    avail: p.availability,
    tone: p.tone,
    beds: p.beds,
    baths: p.baths,
    furnished: p.furnished ? 'Furnished' : 'Unfurnished',
    minStay: p.minStay,
    amenities: p.amenities,
    desc: p.description,
    // Cloudinary photos are resized and compressed on the fly; local photos are used as they are.
    photos: p.photos.map((ph) => ph.url.replace('/image/upload/', '/image/upload/f_auto,q_auto,c_limit,w_1800/')),
  });
}

/** Every published listing, featured first, then newest first. */
export async function getPublishedListings(): Promise<ListingWithRwf[]> {
  'use cache';
  cacheLife('hours');
  cacheTag(LISTINGS_TAG);
  const rows = await db.property.findMany({
    where: { status: 'PUBLISHED' },
    include: withPhotos,
    orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
  });
  return rows.map(toListing);
}

/** One published listing by its URL slug, or null. */
export async function getPublishedListing(slug: string): Promise<ListingWithRwf | null> {
  'use cache';
  cacheLife('hours');
  cacheTag(LISTINGS_TAG);
  const row = await db.property.findFirst({ where: { slug, status: 'PUBLISHED' }, include: withPhotos });
  return row ? toListing(row) : null;
}

export async function getPublishedSlugs(): Promise<string[]> {
  'use cache';
  cacheLife('hours');
  cacheTag(LISTINGS_TAG);
  const rows = await db.property.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true } });
  return rows.map((r) => r.slug);
}
