import 'server-only';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

// Shared pieces for the link-preview images (WhatsApp, X, Facebook, LinkedIn).
// Files live in src/og and are bundled with the server via outputFileTracingIncludes in next.config.ts.

export const OG_SIZE = { width: 1200, height: 630 };

const dir = join(process.cwd(), 'src', 'og');
const file = (name: string) => readFile(join(dir, name));
const dataUrl = async (name: string, type: string) => `data:${type};base64,${(await file(name)).toString('base64')}`;

export async function ogFonts() {
  const [serif, sans700, sans800] = await Promise.all([
    file('cormorant-garamond-latin-700-normal.woff'),
    file('manrope-latin-700-normal.woff'),
    file('manrope-latin-800-normal.woff'),
  ]);
  return [
    { name: 'Serif', data: serif, weight: 700 as const, style: 'normal' as const },
    { name: 'Sans', data: sans700, weight: 700 as const, style: 'normal' as const },
    { name: 'Sans', data: sans800, weight: 800 as const, style: 'normal' as const },
  ];
}

export const brandImages = async () => ({
  mark: await dataUrl('hibare-mark.png', 'image/png'), // 253 x 221
  word: await dataUrl('hibare-word.png', 'image/png'), // 669 x 104
  sunset: await dataUrl('kigali-sunset.jpg', 'image/jpeg'),
});

export const C = { ink: '#0F1E15', green: '#162A1E', cream: '#FFF8EC', gold: '#C8A96B', goldLight: '#E6C27A' };

/**
 * Link previews are photos, so a JPEG is about 10x smaller than the PNG that ImageResponse makes.
 * WhatsApp skips preview images that are too big, so this keeps them well under its limit.
 */
export async function asJpeg(res: Response): Promise<Response> {
  const png = Buffer.from(await res.arrayBuffer());
  const jpg = await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  // A fixed size and a CDN cache: WhatsApp gives up on images that are slow or streamed in chunks.
  return new Response(new Uint8Array(jpg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Content-Length': String(jpg.length),
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
