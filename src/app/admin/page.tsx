import { Suspense } from 'react';
import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { isAdmin } from '@/lib/admin';
import { cloudinaryReady } from '@/lib/cloudinary';
import AdminSignIn from '@/components/admin/AdminSignIn';
import AdminBar from '@/components/admin/AdminBar';
import AdminView, { type AdminData } from '@/components/admin/AdminView';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminPage({ searchParams }: PageProps<'/admin'>) {
  return (
    <Suspense fallback={<div style={{ minHeight: '70vh' }} aria-busy="true" />}>
      <Admin searchParams={searchParams} />
    </Suspense>
  );
}

async function Admin({ searchParams }: { searchParams: PageProps<'/admin'>['searchParams'] }) {
  if (!(await isAdmin())) return <><AdminBar loggedIn={false} /><AdminSignIn wrongPassword={(await searchParams).error === '1'} /></>;
  return <><AdminBar loggedIn /><AdminView data={await loadAdminData()} uploadsOn={cloudinaryReady()} /></>;
}

async function loadAdminData(): Promise<AdminData> {
  const newestFirst = { createdAt: 'desc' } as const;
  const [enquiries, moves, submissions, listings] = await Promise.all([
    db.enquiry.findMany({ orderBy: newestFirst, take: 200, include: { property: { select: { title: true, slug: true, neighbourhood: true } } } }),
    db.moveBooking.findMany({ orderBy: newestFirst, take: 200 }),
    db.submission.findMany({ orderBy: newestFirst, take: 200, include: { property: { select: { slug: true } } } }),
    db.property.findMany({
      where: { status: { in: ['PUBLISHED', 'ARCHIVED'] } },
      orderBy: newestFirst,
      select: { id: true, slug: true, title: true, neighbourhood: true, priceUsd: true, stay: true, status: true, photos: { orderBy: { position: 'asc' }, select: { id: true, url: true } }, _count: { select: { enquiries: true } } },
    }),
  ]);

  return {
    enquiries: enquiries.map((e) => ({
      id: e.id,
      name: e.name,
      phone: e.phone,
      date: e.moveInDate,
      message: e.message,
      status: e.status,
      createdAt: e.createdAt.toISOString(),
      listing: e.property ? { title: e.property.title, slug: e.property.slug, place: e.property.neighbourhood } : null,
    })),
    moves: moves.map((m) => ({
      id: m.id,
      name: m.name,
      phone: m.phone,
      vehicle: m.vehicle,
      from: m.fromArea,
      to: m.toArea,
      km: m.distanceKm,
      manualKm: m.manualKm,
      quoteRwf: m.quoteRwf,
      date: m.moveDate,
      status: m.status,
      createdAt: m.createdAt.toISOString(),
    })),
    submissions: submissions.map((s) => ({
      id: s.id,
      name: s.name,
      phone: s.phone,
      title: s.title,
      type: s.type,
      place: s.neighbourhood,
      beds: s.beds,
      baths: s.baths,
      stay: s.stay,
      priceUsd: s.priceUsd,
      furnished: s.furnished,
      amenities: s.amenities,
      description: s.description,
      photoNames: s.photoNames,
      photoUrls: s.photoUrls,
      status: s.status,
      slug: s.property?.slug ?? null,
      createdAt: s.createdAt.toISOString(),
    })),
    listings: listings.map((l) => ({
      id: l.id,
      slug: l.slug,
      title: l.title,
      place: l.neighbourhood,
      priceUsd: l.priceUsd,
      stay: l.stay,
      live: l.status === 'PUBLISHED',
      photos: l.photos,
      enquiries: l._count.enquiries,
    })),
  };
}
