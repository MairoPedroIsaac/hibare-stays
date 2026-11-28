import type { Metadata } from 'next';
import StaysView from '@/components/views/StaysView';
import { getPublishedListings } from '@/lib/properties';

export const metadata: Metadata = {
  title: 'Stays',
  description: 'Browse apartments, villas and studios across Kigali. Swipe through the photos, then enquire in a tap.',
};

export default async function Page() {
  return <StaysView published={await getPublishedListings()} />;
}
