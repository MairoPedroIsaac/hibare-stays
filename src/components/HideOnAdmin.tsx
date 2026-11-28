'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** The admin pages have their own slim bar, so the public header and footer are hidden there. */
export default function HideOnAdmin({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return null;
  return <>{children}</>;
}
