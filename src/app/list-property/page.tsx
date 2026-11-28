import type { Metadata } from 'next';
import ListPropertyView from '@/components/views/ListPropertyView';

export const metadata: Metadata = {
  title: 'List a Property',
  description: 'Own a property in Kigali? List it on Hibare and reach people looking for their next space.',
};

export default function Page() {
  return <ListPropertyView />;
}
