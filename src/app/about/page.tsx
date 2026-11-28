import type { Metadata } from 'next';
import AboutView from '@/components/views/AboutView';

export const metadata: Metadata = {
  title: 'About',
  description: 'In our language, Hibare means a special place, where style, comfort and culture come alive.',
};

export default function Page() {
  return <AboutView />;
}
