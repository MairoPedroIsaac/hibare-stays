import type { Metadata } from 'next';
import MuseView from '@/components/views/MuseView';

export const metadata: Metadata = {
  title: 'Muse Network',
  description: 'A community of creators bringing spaces, places and experiences to life.',
};

export default function Page() {
  return <MuseView />;
}
