import HomeView from '@/components/views/HomeView';
import { getPublishedListings } from '@/lib/properties';

export default async function HomePage() {
  return <HomeView published={await getPublishedListings()} />;
}
