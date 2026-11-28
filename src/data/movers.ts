// Shared by the Movers page and the booking action, so the saved quote matches what the customer saw.

export type Vehicle = 'tricycle' | 'van' | 'truck';

// RATES (RWF): placeholder numbers. Replace with Hibare Movers' real fixed rates.
export const RATES: Record<Vehicle, { base: number; perKm: number }> = {
  tricycle: { base: 10000, perKm: 600 },
  van: { base: 40000, perKm: 1500 },
  truck: { base: 80000, perKm: 2500 },
};

// Approximate area centres (lat, lon) used for the distance estimate.
export const AREAS: Record<string, [number, number]> = {
  'Downtown (CBD)': [-1.944, 30.0619],
  Kiyovu: [-1.9535, 30.0605],
  Kimihurura: [-1.95, 30.091],
  Kacyiru: [-1.938, 30.069],
  Nyarutarama: [-1.933, 30.101],
  Gishushu: [-1.954, 30.111],
  Remera: [-1.956, 30.109],
  Kimironko: [-1.938, 30.125],
  Gisozi: [-1.912, 30.06],
  Kicukiro: [-1.979, 30.099],
  Nyamirambo: [-1.977, 30.042],
  Kanombe: [-1.97, 30.135],
};

const rad = (d: number) => (d * Math.PI) / 180;

/** Road distance estimate in km between two areas (straight line × 1.3, at least 2 km). */
export function estimateKm(from: string, to: string): number {
  const a = AREAS[from] || AREAS['Kiyovu'];
  const b = AREAS[to] || AREAS['Kacyiru'];
  const dLat = rad(b[0] - a[0]);
  const dLon = rad(b[1] - a[1]);
  const x = Math.pow(Math.sin(dLat / 2), 2) + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.pow(Math.sin(dLon / 2), 2);
  const straight = 2 * 6371 * Math.asin(Math.sqrt(x));
  return Math.max(2, Math.round(straight * 1.3 * 10) / 10);
}

/** Price in RWF: base fee plus the per-km rate for every started km. */
export function quote(vehicle: Vehicle, km: number) {
  const rate = RATES[vehicle];
  const chargeKm = Math.max(1, Math.ceil(km));
  const distCost = rate.perKm * chargeKm;
  return { rate, chargeKm, distCost, total: rate.base + distCost };
}
