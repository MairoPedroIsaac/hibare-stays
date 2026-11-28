'use client';

import { getUploadTicket } from '@/app/uploads/actions';

export const MAX_PHOTO_MB = 10;

/** Shrinks big phone photos before upload (long side 2400px, JPEG), so uploads are quick on mobile data. */
async function shrink(file: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 1.5 * 1024 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext('2d')?.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, 'image/jpeg', 0.86));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

/** Uploads photos to Cloudinary and returns their links, in the same order. */
export async function uploadPhotos(files: File[], kind: 'submission' | 'listing', onProgress?: (done: number) => void): Promise<string[]> {
  const res = await getUploadTicket(kind);
  if (!res.ok) throw new Error(res.error);
  const t = res.ticket;
  const urls: string[] = [];
  for (const file of files) {
    if (file.size > MAX_PHOTO_MB * 1024 * 1024) throw new Error(`"${file.name}" is bigger than ${MAX_PHOTO_MB} MB.`);
    const body = new FormData();
    body.append('file', await shrink(file), file.name);
    body.append('api_key', t.apiKey);
    body.append('timestamp', String(t.timestamp));
    body.append('folder', t.folder);
    body.append('allowed_formats', t.allowedFormats);
    body.append('signature', t.signature);
    const r = await fetch(`https://api.cloudinary.com/v1_1/${t.cloudName}/image/upload`, { method: 'POST', body });
    const data = await r.json().catch(() => null);
    if (!r.ok || !data?.secure_url) throw new Error(`"${file.name}" could not be uploaded.`);
    urls.push(data.secure_url);
    onProgress?.(urls.length);
  }
  return urls;
}
