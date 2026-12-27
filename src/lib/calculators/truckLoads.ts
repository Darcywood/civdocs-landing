/**
 * Truck loads calculator.
 *
 * Converts a bank (in-ground) volume into loose cubic metres and tonnes, then works out
 * how many truck loads are needed by volume and by payload. The number of loads is the
 * larger of the two, rounded up.
 */
import { CalcError, CalcResult, isFiniteNumber, round } from './shared';

export interface TruckLoadsInput {
  /** Volume in the ground before digging, bank cubic metres. */
  bankCubicMetres: number;
  /** Bulking (swell) when dug, percent. Loose m3 = bank m3 x (1 + bulking / 100). */
  bulkingPercent: number;
  /** Density in the ground, tonnes per bank cubic metre. Leave blank to size by volume only. */
  bankDensityTonnesPerM3?: number | null;
  /** Loose volume one truck can carry, cubic metres. */
  truckVolumeM3: number;
  /** Payload one truck can carry, tonnes. Only used when a density is given. */
  truckPayloadTonnes?: number | null;
}

export interface TruckLoadsResult {
  looseCubicMetres: number;
  tonnes: number | null;
  loadsByVolume: number;
  loadsByWeight: number | null;
  loadsNeeded: number;
  limitedBy: 'volume' | 'weight' | 'either';
  averageLooseM3PerLoad: number;
}

export const TRUCK_LOADS_EXAMPLE: TruckLoadsInput = {
  bankCubicMetres: 1000,
  bulkingPercent: 25,
  bankDensityTonnesPerM3: 1.8,
  truckVolumeM3: 12,
  truckPayloadTonnes: 20,
};

const has = (v: number | null | undefined): v is number => v !== null && v !== undefined;

export function calculateTruckLoads(input: TruckLoadsInput): CalcResult<TruckLoadsResult> {
  const e: CalcError[] = [];
  if (!isFiniteNumber(input.bankCubicMetres) || input.bankCubicMetres <= 0) e.push({ field: 'bankCubicMetres', message: 'Enter the volume in the ground, more than 0.' });
  if (!isFiniteNumber(input.bulkingPercent) || input.bulkingPercent < 0) e.push({ field: 'bulkingPercent', message: "Bulking can't be less than 0." });
  if (!isFiniteNumber(input.truckVolumeM3) || input.truckVolumeM3 <= 0) e.push({ field: 'truckVolumeM3', message: 'Enter the truck volume, more than 0.' });
  const useWeight = has(input.bankDensityTonnesPerM3) || has(input.truckPayloadTonnes);
  if (useWeight) {
    if (!has(input.bankDensityTonnesPerM3) || !isFiniteNumber(input.bankDensityTonnesPerM3) || input.bankDensityTonnesPerM3 <= 0) {
      e.push({ field: 'bankDensityTonnesPerM3', message: 'Enter the density, more than 0, or clear both weight fields.' });
    }
    if (!has(input.truckPayloadTonnes) || !isFiniteNumber(input.truckPayloadTonnes) || input.truckPayloadTonnes <= 0) {
      e.push({ field: 'truckPayloadTonnes', message: 'Enter the truck payload, more than 0, or clear both weight fields.' });
    }
  }
  if (e.length > 0) return { ok: false, errors: e };

  const loose = input.bankCubicMetres * (1 + input.bulkingPercent / 100);
  const byVolume = loose / input.truckVolumeM3;
  let tonnes: number | null = null;
  let byWeight: number | null = null;
  if (useWeight) {
    tonnes = input.bankCubicMetres * (input.bankDensityTonnesPerM3 as number);
    byWeight = tonnes / (input.truckPayloadTonnes as number);
  }
  const governing = byWeight !== null ? Math.max(byVolume, byWeight) : byVolume;
  // Small tolerance so 10.0000000001 does not round up to 11.
  const loadsNeeded = Math.ceil(governing - 1e-9);
  let limitedBy: TruckLoadsResult['limitedBy'] = 'volume';
  if (byWeight !== null) {
    if (Math.abs(byWeight - byVolume) < 1e-9) limitedBy = 'either';
    else limitedBy = byWeight > byVolume ? 'weight' : 'volume';
  }
  return {
    ok: true,
    value: {
      looseCubicMetres: round(loose, 2),
      tonnes: tonnes === null ? null : round(tonnes, 2),
      loadsByVolume: round(byVolume, 2),
      loadsByWeight: byWeight === null ? null : round(byWeight, 2),
      loadsNeeded,
      limitedBy,
      averageLooseM3PerLoad: round(loose / loadsNeeded, 2),
    },
  };
}
