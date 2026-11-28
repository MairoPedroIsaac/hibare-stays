'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

// These pages have their own slim bar, so the public header and footer are hidden there.
const OWN_BAR = ['/admin', '/signin', '/signup', '/forgot', '/reset'];

export default function HideOnAdmin({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (OWN_BAR.some((p) => pathname === p || pathname.startsWith(p + '/'))) return null;
  return <>{children}</>;
}
