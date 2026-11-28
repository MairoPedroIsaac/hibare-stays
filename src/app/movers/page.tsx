import type { Metadata } from 'next';
import MoversView from '@/components/views/MoversView';

export const metadata: Metadata = {
  title: 'Movers',
  description: 'Pick a tricycle, van or big open-back van, set your route and see your price straight away.',
};

export default function Page() {
  return <MoversView />;
}
