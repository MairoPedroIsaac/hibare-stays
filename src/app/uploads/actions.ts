'use server';

import { cloudinaryReady, uploadTicket, type UploadTicket } from '@/lib/cloudinary';
import { isAdmin } from '@/lib/admin';

export type TicketResult = { ok: true; ticket: UploadTicket } | { ok: false; error: string };

/** Lets the browser upload photos: owners into "submissions", the Hibare team into "listings". */
export async function getUploadTicket(kind: 'submission' | 'listing'): Promise<TicketResult> {
  if (!cloudinaryReady()) return { ok: false, error: 'Photo uploads are not switched on yet.' };
  if (kind === 'listing') {
    if (!(await isAdmin())) return { ok: false, error: 'Please log in to the back office again.' };
    return { ok: true, ticket: uploadTicket('hibare/listings') };
  }
  return { ok: true, ticket: uploadTicket('hibare/submissions') };
}

export async function uploadsReady(): Promise<boolean> {
  return cloudinaryReady();
}
