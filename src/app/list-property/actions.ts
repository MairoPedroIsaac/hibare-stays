'use server';

import { db } from '@/lib/db';
import { currentUserId } from '@/auth';
import { isOurPhoto } from '@/lib/cloudinary';
import type { PropertyType, StayType } from '@/generated/prisma/client';

export type SubmissionInput = {
  name: string;
  phone: string;
  title: string;
  type: string;
  place: string;
  beds: string;
  baths: string;
  stay: string;
  price: string;
  furnished: string;
  amenities: string[];
  desc: string;
  photoNames: string[];
  photoUrls?: string[];
};

export type SubmitResult = { ok: true; id: string } | { ok: false; error: string };

const TYPES: Record<string, PropertyType> = { apartment: 'APARTMENT', villa: 'VILLA', studio: 'STUDIO' };
const STAYS: Record<string, StayType> = { short: 'SHORT', monthly: 'MONTHLY', long: 'LONG' };
const NEIGHBOURHOODS = ['Kiyovu', 'Kimihurura', 'Kacyiru', 'Nyarutarama', 'Gishushu'];
const BEDS = ['Studio', '1', '2', '3', '4', '5+'];
const BATHS = ['1', '2', '3', '4+'];

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Saves a "List a Property" form for the Hibare team to review. Nothing is published automatically. */
export async function submitProperty(input: SubmissionInput): Promise<SubmitResult> {
  const name = clean(input.name, 120);
  const phone = clean(input.phone, 40);
  const price = Number(clean(input.price, 12));
  const type = TYPES[clean(input.type, 20)];
  const stay = STAYS[clean(input.stay, 20)];
  const neighbourhood = clean(input.place, 60);
  const beds = clean(input.beds, 10);
  const baths = clean(input.baths, 10);

  if (!name || !phone || !NEIGHBOURHOODS.includes(neighbourhood) || !(price > 0) || !type || !stay || !BEDS.includes(beds) || !BATHS.includes(baths)) {
    return { ok: false, error: 'Some details are missing or not valid. Please check the form.' };
  }

  try {
    const row = await db.submission.create({
      data: {
        name,
        phone,
        title: clean(input.title, 120) || null,
        type,
        neighbourhood,
        beds,
        baths,
        stay,
        priceUsd: Math.round(price),
        furnished: clean(input.furnished, 20) !== 'Unfurnished',
        amenities: (Array.isArray(input.amenities) ? input.amenities : []).map((a) => clean(a, 40)).filter(Boolean).slice(0, 20),
        description: clean(input.desc, 2000) || null,
        userId: await currentUserId(),
        photoUrls: (Array.isArray(input.photoUrls) ? input.photoUrls : []).filter(isOurPhoto).slice(0, 8),
        photoNames: (Array.isArray(input.photoNames) ? input.photoNames : []).map((n) => clean(n, 200)).filter(Boolean).slice(0, 4),
      },
      select: { id: true },
    });
    return { ok: true, id: row.id };
  } catch (err) {
    console.error('submitProperty failed', err);
    return { ok: false, error: 'We could not save your listing just now. Please try again in a moment.' };
  }
}
