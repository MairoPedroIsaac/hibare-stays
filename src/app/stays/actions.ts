'use server';

import { db } from '@/lib/db';
import { currentUserId } from '@/auth';

export type EnquiryInput = { slug: string; title: string; name: string; phone: string; date: string; msg: string };
export type ActionResult = { ok: true; id: string } | { ok: false; error: string };

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Saves a "Send enquiry" from a listing page for the Hibare team to answer. */
export async function sendEnquiry(input: EnquiryInput): Promise<ActionResult> {
  const name = clean(input.name, 120);
  const phone = clean(input.phone, 40);
  if (!name || !phone) return { ok: false, error: 'Please add your name and WhatsApp number.' };

  try {
    const property = await db.property.findUnique({ where: { slug: clean(input.slug, 200) }, select: { id: true } });
    let message = clean(input.msg, 2000);
    // Listings previewed in the browser aren't in the database yet, so keep their name with the message.
    if (!property) message = `About: ${clean(input.title, 120)}${message ? '\n\n' + message : ''}`;

    const row = await db.enquiry.create({
      data: { name, phone, moveInDate: clean(input.date, 40) || null, message: message || null, propertyId: property?.id ?? null, userId: await currentUserId() },
      select: { id: true },
    });
    return { ok: true, id: row.id };
  } catch (err) {
    console.error('sendEnquiry failed', err);
    return { ok: false, error: 'We could not send your enquiry just now.' };
  }
}
