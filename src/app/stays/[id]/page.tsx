import { Suspense } from 'react';
import type { Metadata } from 'next';
import ListingView from '@/components/views/ListingView';
import { getPublishedListing, getPublishedSlugs } from '@/lib/properties';

type Params = PageProps<'/stays/[id]'>['params'];

// Each published listing gets its own pre-rendered page (good for search and sharing).
// Previews made through "List a Property" only exist in the visitor's browser,
// so unknown slugs still render and are looked up on the client.
export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const l = await getPublishedListing(id);
  if (!l) return { title: 'Space' };
  return {
    title: `${l.title}, ${l.place}`,
    description: l.desc,
    // The preview image comes from ./opengraph-image.tsx (photo, name, area and price).
    openGraph: { siteName: 'Hibare', type: 'website', title: `${l.title}, ${l.place} · Hibare`, description: `${l.price} ${l.unit}. ${l.desc}` },
  };
}

async function Listing({ params }: { params: Params }) {
  const { id } = await params;
  return <ListingView id={id} listing={await getPublishedListing(id)} />;
}

export default function ListingPage({ params }: PageProps<'/stays/[id]'>) {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-busy="true" />}>
      <Listing params={params} />
    </Suspense>
  );
}
