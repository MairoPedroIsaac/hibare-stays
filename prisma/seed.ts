// Loads the sample listings from the original design into the database.
// Run with: npm run db:seed  (safe to run again: it updates listings by slug)
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient, type PropertyType, type StayType } from '../src/generated/prisma/client';

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

type Seed = {
  slug: string;
  featured?: boolean;
  tag: string;
  title: string;
  neighbourhood: string;
  type: PropertyType;
  stay: StayType;
  priceUsd: number;
  availability: string;
  tone: string;
  beds: string;
  baths: string;
  furnished: boolean;
  minStay: string;
  amenities: string[];
  description: string;
  photos: string[];
};

// SAMPLE DATA from the design: replace with real listings.
const LISTINGS: Seed[] = [
  { slug: 'modern-city-living-kiyovu', featured: true, tag: 'FURNISHED · 1 BED', title: 'Modern city living', neighbourhood: 'Kiyovu', type: 'APARTMENT', stay: 'MONTHLY', priceUsd: 500, availability: 'Available now', tone: '#DFE5D8', beds: '1', baths: '1', furnished: true, minStay: '1 month', amenities: ['WiFi', 'Air conditioning', 'Equipped kitchen', 'Balcony with a view', 'Secure parking'], description: 'A bright furnished one-bedroom in the heart of Kiyovu, with warm wood finishes, a full kitchen and a balcony made for evenings over the hills.', photos: ['/assets/2f8d34bec14243bc6cf104f7fade71e1.jpg', '/assets/ca864faebd18fef77d3ddea762180a67.jpg', '/assets/2c626cb250b4e8331efd19db5f2d8bd3.jpg', '/assets/7df5fe975e19f904347401f72df00d52.jpg'] },
  { slug: 'comfort-in-kigali-kimihurura', featured: true, tag: 'SHORT STAY · 2 BED', title: 'Comfort in Kigali', neighbourhood: 'Kimihurura', type: 'APARTMENT', stay: 'SHORT', priceUsd: 80, availability: 'Available now', tone: '#EBDFC6', beds: '2', baths: '2', furnished: true, minStay: '1 night', amenities: ['WiFi', 'Air conditioning', 'Fitness room', 'Equipped kitchen'], description: 'A comfortable two-bedroom for short stays, with everything you need while you are in Kigali.', photos: ['/assets/6fbba48705d9c25ba011b802c63007fb.jpg', '/assets/0a25c6adf56ddf93b816d9123ebffdf4.jpg'] },
  { slug: 'hillside-family-villa-nyarutarama', featured: true, tag: 'VILLA · 4 BED', title: 'Hillside family villa', neighbourhood: 'Nyarutarama', type: 'VILLA', stay: 'LONG', priceUsd: 2200, availability: 'From 15 Dec', tone: '#D3DDCF', beds: '4', baths: '3', furnished: false, minStay: '12 months', amenities: ['Garden', 'Secure parking', 'Backup power', 'Staff quarters'], description: 'A spacious family villa with a stone-clad entrance, a lawn and a gated drive, on a quiet hillside in Nyarutarama.', photos: ['/assets/30804817aa34662ab83b25caca6bd860.jpg'] },
  { slug: 'balcony-view-apartment-kacyiru', tag: 'FURNISHED · 2 BED', title: 'Balcony view apartment', neighbourhood: 'Kacyiru', type: 'APARTMENT', stay: 'MONTHLY', priceUsd: 650, availability: 'Available now', tone: '#EAE0CC', beds: '2', baths: '2', furnished: true, minStay: '1 month', amenities: ['WiFi', 'Balcony', 'Air conditioning', 'Equipped kitchen'], description: 'A bright furnished two-bedroom in Kacyiru, with balcony doors that open onto views over the hills.', photos: ['/assets/9b0208c4021556c301ea970bd98164ba.jpg'] },
  { slug: 'skyline-residence-gishushu', tag: 'APARTMENT · 3 BED', title: 'Skyline residence', neighbourhood: 'Gishushu', type: 'APARTMENT', stay: 'LONG', priceUsd: 1100, availability: 'From 5 Jan', tone: '#DCE3D3', beds: '3', baths: '2', furnished: false, minStay: '12 months', amenities: ['Balcony', 'Lift', 'Secure parking', 'Backup water'], description: 'A light-filled three-bedroom with skyline views in Gishushu.', photos: ['/assets/dee586af9484faa240d74ad1308dcc40.jpg', '/assets/e654dbe122e2afd6d58ae4d73b72eb67.jpg'] },
];

async function main() {
  // Newest first on the site, so insert the last one first.
  for (const [i, { photos, ...l }] of [...LISTINGS].reverse().entries()) {
    const data = { ...l, featured: !!l.featured, status: 'PUBLISHED' as const, createdAt: new Date(Date.UTC(2026, 10, 1, 0, i)) };
    const property = await db.property.upsert({ where: { slug: l.slug }, update: data, create: data });
    await db.propertyPhoto.deleteMany({ where: { propertyId: property.id } });
    await db.propertyPhoto.createMany({
      data: photos.map((url, position) => ({ url, position, alt: `${l.title}, photo ${position + 1}`, propertyId: property.id })),
    });
    console.log(`✓ ${l.title}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
