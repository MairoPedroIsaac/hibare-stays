'use server';

import { db } from '@/lib/db';
import { currentUserId } from '@/auth';
import { AREAS, estimateKm, quote, type Vehicle } from '@/data/movers';

export type MoveInput = { vehicle: string; from: string; to: string; km: number; manual: boolean; name: string; phone: string; date: string };
export type ActionResult = { ok: true; id: string } | { ok: false; error: string };

const VEHICLES: Record<Vehicle, 'TRICYCLE' | 'VAN' | 'TRUCK'> = { tricycle: 'TRICYCLE', van: 'VAN', truck: 'TRUCK' };
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Saves a Hibare Movers booking. The price is worked out again here so it can't be changed in the browser. */
export async function bookMove(input: MoveInput): Promise<ActionResult> {
  const vehicle = clean(input.vehicle, 20) as Vehicle;
  const fromArea = clean(input.from, 60);
  const toArea = clean(input.to, 60);
  const name = clean(input.name, 120);
  const phone = clean(input.phone, 40);
  const manualKm = input.manual === true;
  const typedKm = Number(input.km);

  if (!VEHICLES[vehicle] || !AREAS[fromArea] || !AREAS[toArea] || !name || !phone || (manualKm && !(typedKm >= 1 && typedKm <= 60))) {
    return { ok: false, error: 'Some details are missing or not valid.' };
  }

  const distanceKm = manualKm ? Math.round(typedKm) : estimateKm(fromArea, toArea);
  try {
    const row = await db.moveBooking.create({
      data: {
        name,
        phone,
        vehicle: VEHICLES[vehicle],
        fromArea,
        toArea,
        distanceKm,
        manualKm,
        quoteRwf: quote(vehicle, distanceKm).total,
        moveDate: clean(input.date, 40) || null,
        userId: await currentUserId(),
      },
      select: { id: true },
    });
    return { ok: true, id: row.id };
  } catch (err) {
    console.error('bookMove failed', err);
    return { ok: false, error: 'We could not save your booking just now.' };
  }
}
