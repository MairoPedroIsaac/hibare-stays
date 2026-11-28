export type StayType = 'short' | 'monthly' | 'long';
export type PropertyType = 'apartment' | 'villa' | 'studio';

export type Listing = {
  /** URL slug: /stays/<id>. */
  id: string;
  featured?: boolean;
  isNew?: boolean;
  tag: string;
  title: string;
  place: string;
  type: PropertyType;
  typeLabel: string;
  stay: StayType;
  price: string;
  unit: string;
  avail: string;
  tone: string;
  beds: string;
  baths: string;
  furnished: string;
  minStay: string;
  amenities: string[];
  desc: string;
  /** Image URLs. The first one is the cover. */
  photos: string[];
};

export type Filters = { type: string; place: string; stay: string };
export const DEFAULT_FILTERS: Filters = { type: 'any', place: 'any', stay: 'any' };

export const NEIGHBOURHOODS = ['Kiyovu', 'Kimihurura', 'Kacyiru', 'Nyarutarama', 'Gishushu'];

/** Approximate exchange rate: update when it changes. */
export const USD_RWF = 1450;

export function rwfFor(price: string): string {
  const n = Number(String(price || '').replace(/[^0-9.]/g, ''));
  return n > 0 ? '≈ RWF ' + Math.round(n * USD_RWF).toLocaleString('en-US') : '';
}

export type ListingWithRwf = Listing & { rwf: string };

export function withRwf(l: Listing): ListingWithRwf {
  return { ...l, rwf: rwfFor(l.price) };
}
