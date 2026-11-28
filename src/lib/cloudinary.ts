import 'server-only';
import { createHash } from 'node:crypto';

// Photos go straight from the visitor's browser to Cloudinary (free plan), signed here so
// only uploads we allow are accepted. The secret never leaves the server.
const cloud = () => process.env.CLOUDINARY_CLOUD_NAME?.trim() ?? '';
const key = () => process.env.CLOUDINARY_API_KEY?.trim() ?? '';
const secret = () => process.env.CLOUDINARY_API_SECRET?.trim() ?? '';

export const cloudinaryReady = () => !!(cloud() && key() && secret());

export type UploadTicket = { cloudName: string; apiKey: string; timestamp: number; folder: string; allowedFormats: string; signature: string };

/** A short-lived permission to upload images into one Hibare folder. */
export function uploadTicket(folder: 'hibare/submissions' | 'hibare/listings'): UploadTicket {
  const timestamp = Math.floor(Date.now() / 1000);
  const allowedFormats = 'jpg,jpeg,png,webp,heic,avif';
  const params: Record<string, string | number> = { allowed_formats: allowedFormats, folder, timestamp };
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&');
  const signature = createHash('sha1').update(toSign + secret()).digest('hex');
  return { cloudName: cloud(), apiKey: key(), timestamp, folder, allowedFormats, signature };
}

/** Only accept photo links that point at our own Cloudinary account. */
export function isOurPhoto(url: unknown): url is string {
  return typeof url === 'string' && !!cloud() && url.startsWith(`https://res.cloudinary.com/${cloud()}/image/upload/`) && url.length < 500;
}
