'use server';

import { revalidatePath, updateTag } from 'next/cache';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/admin';
import { isOurPhoto } from '@/lib/cloudinary';
import { LISTINGS_TAG } from '@/lib/properties';
import type { RequestStatus } from '@/generated/prisma/client';

const STATUSES: RequestStatus[] = ['NEW', 'CONTACTED', 'CONFIRMED', 'CLOSED'];

export async function setEnquiryStatus(id: string, status: RequestStatus) {
  await requireAdmin();
  if (!STATUSES.includes(status)) return;
  await db.enquiry.update({ where: { id }, data: { status } });
  revalidatePath('/admin');
}

export async function setMoveStatus(id: string, status: RequestStatus) {
  await requireAdmin();
  if (!STATUSES.includes(status)) return;
  await db.moveBooking.update({ where: { id }, data: { status } });
  revalidatePath('/admin');
}

const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'space';

const TYPE_LABELS = { APARTMENT: 'Apartment', VILLA: 'Villa', STUDIO: 'Studio' } as const;

/** Turns a "List a Property" request into a live listing on Stays. Photos are added later. */
export async function publishSubmission(id: string): Promise<{ ok: boolean; slug?: string; error?: string }> {
  await requireAdmin();
  const s = await db.submission.findUnique({ where: { id } });
  if (!s) return { ok: false, error: 'This request no longer exists.' };
  if (s.propertyId) return { ok: false, error: 'This one is already published.' };

  const title = s.title?.trim() || `${TYPE_LABELS[s.type]} in ${s.neighbourhood}`;
  // Add the area to the link unless the title already names it (avoids "...-kiyovu-kiyovu").
  let slug = slugify(title.toLowerCase().includes(s.neighbourhood.toLowerCase()) ? title : `${title}-${s.neighbourhood}`);
  if (await db.property.findUnique({ where: { slug }, select: { id: true } })) slug = `${slug}-${s.id.slice(-5)}`;
  const bedsTag = s.beds === 'Studio' ? 'STUDIO' : `${s.beds} BED`;

  await db.$transaction(async (tx) => {
    const owner = await tx.owner.create({ data: { name: s.name, phone: s.phone } });
    await tx.property.create({
      data: {
        slug,
        title,
        tag: `${s.furnished ? 'FURNISHED' : 'UNFURNISHED'} · ${bedsTag}`,
        neighbourhood: s.neighbourhood,
        type: s.type,
        stay: s.stay,
        priceUsd: s.priceUsd,
        beds: s.beds,
        baths: s.baths,
        furnished: s.furnished,
        minStay: s.stay === 'SHORT' ? '1 night' : s.stay === 'MONTHLY' ? '1 month' : '12 months',
        amenities: s.amenities.length ? s.amenities : ['Details to be confirmed'],
        description: s.description?.trim() || 'Full details to be confirmed with the host.',
        status: 'PUBLISHED',
        ownerId: owner.id,
        submission: { connect: { id: s.id } },
        photos: { create: s.photoUrls.map((url, position) => ({ url, position, alt: `${title}, photo ${position + 1}` })) },
      },
    });
    await tx.submission.update({ where: { id }, data: { status: 'PUBLISHED' } });
  });
  updateTag(LISTINGS_TAG);
  revalidatePath('/admin');
  return { ok: true, slug };
}

export async function setSubmissionStatus(id: string, status: 'NEW' | 'REVIEWED' | 'REJECTED') {
  await requireAdmin();
  if (!['NEW', 'REVIEWED', 'REJECTED'].includes(status)) return;
  await db.submission.updateMany({ where: { id, propertyId: null }, data: { status } });
  revalidatePath('/admin');
}

/** Takes a listing off Stays. It stays in the database as archived and can go back up. */
export async function setListingLive(id: string, live: boolean) {
  await requireAdmin();
  await db.property.update({ where: { id }, data: { status: live ? 'PUBLISHED' : 'ARCHIVED' } });
  updateTag(LISTINGS_TAG);
  revalidatePath('/admin');
}

/** Adds uploaded photos to the end of a listing's gallery. */
export async function addListingPhotos(propertyId: string, urls: string[]) {
  await requireAdmin();
  const good = urls.filter(isOurPhoto).slice(0, 12);
  if (!good.length) return;
  const p = await db.property.findUnique({ where: { id: propertyId }, select: { title: true, photos: { select: { position: true }, orderBy: { position: 'desc' }, take: 1 } } });
  if (!p) return;
  const start = (p.photos[0]?.position ?? -1) + 1;
  await db.propertyPhoto.createMany({ data: good.map((url, i) => ({ url, propertyId, position: start + i, alt: `${p.title}, photo ${start + i + 1}` })) });
  updateTag(LISTINGS_TAG);
  revalidatePath('/admin');
}

export async function removeListingPhoto(photoId: string) {
  await requireAdmin();
  await db.propertyPhoto.delete({ where: { id: photoId } });
  updateTag(LISTINGS_TAG);
  revalidatePath('/admin');
}

/** Makes a photo the cover (first) photo. */
export async function makeCoverPhoto(photoId: string) {
  await requireAdmin();
  const photo = await db.propertyPhoto.findUnique({ where: { id: photoId }, select: { propertyId: true } });
  if (!photo) return;
  const all = await db.propertyPhoto.findMany({ where: { propertyId: photo.propertyId }, orderBy: { position: 'asc' }, select: { id: true } });
  const order = [photoId, ...all.map((p) => p.id).filter((id) => id !== photoId)];
  await db.$transaction(order.map((id, position) => db.propertyPhoto.update({ where: { id }, data: { position } })));
  updateTag(LISTINGS_TAG);
  revalidatePath('/admin');
}
