'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_FILTERS, type Filters, type ListingWithRwf } from '@/data/listings';

type SiteState = {
  filters: Filters;
  setFilter: (key: keyof Filters, value: string) => void;
  resetFilters: () => void;
  saved: Record<string, boolean>;
  toggleSave: (id: string) => void;
};

const SiteContext = createContext<SiteState | null>(null);

/** Shared, in-browser site state: search filters and saved spaces. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [saved, setSaved] = useState<Record<string, boolean>>({});

  const setFilter = useCallback((key: keyof Filters, value: string) => setFilters((f) => ({ ...f, [key]: value })), []);
  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), []);
  const toggleSave = useCallback((id: string) => setSaved((s) => ({ ...s, [id]: !s[id] })), []);

  const value = useMemo(
    () => ({ filters, setFilter, resetFilters, saved, toggleSave }),
    [filters, setFilter, resetFilters, saved, toggleSave],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteState {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}

/** Published listings from the database. Only what the team has published is shown. */
export function useListings(published: ListingWithRwf[]): ListingWithRwf[] {
  return published;
}
