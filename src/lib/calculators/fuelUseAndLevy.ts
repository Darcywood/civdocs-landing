/**
 * Fuel use and fuel levy calculator.
 *
 * Litres = fuel burn (L/h) x hours.
 * Fuel cost = litres x fuel price.
 * Percentage levy = machine charges x levy percentage / 100.
 * Budgeted rate levy = litres x (fuel price - budgeted fuel rate).
 */
import { CalcError, CalcResult, isFiniteNumber, round } from './shared';

export type FuelLevyMethod = 'percentage' | 'budgeted';

export interface FuelUseAndLevyInput {
  /** Fuel burn rate, litres per hour. */
  fuelBurnPerHour: number;
  /** Hours the machine ran in the period. */
  hours: number;
  /** Fuel price, AUD per litre. */
  fuelPrice: number;
  /** Machine charges for the period, AUD. Optional, used for the percentage levy and totals. */
  machineCharges?: number | null;
  /** Levy method. Defaults to percentage. */
  levyMethod?: FuelLevyMethod;
  /** Levy percentage, for example 10. Used when the method is percentage. */
  levyPercent?: number | null;
  /** Budgeted fuel rate, AUD per litre. Used when the method is budgeted. */
  budgetedFuelRate?: number | null;
}

export interface FuelUseAndLevyResult {
  litres: number;
  fuelCost: number;
  levyMethod: FuelLevyMethod;
  fuelLevy: number | null;
  levyPerHour: number | null;
  fuelCostPerHour: number;
  chargesWithLevy: number | null;
  chargesWithLevyLessFuel: number | null;
}

export const FUEL_USE_AND_LEVY_EXAMPLE: FuelUseAndLevyInput = {
  fuelBurnPerHour: 10,
  hours: 100,
  fuelPrice: 1.9,
  machineCharges: 16000,
  levyMethod: 'percentage',
  levyPercent: 10,
  budgetedFuelRate: 1.6,
};

const has = (v: number | null | undefined): v is number => v !== null && v !== undefined;

export function calculateFuelUseAndLevy(input: FuelUseAndLevyInput): CalcResult<FuelUseAndLevyResult> {
  const e: CalcError[] = [];
  const method: FuelLevyMethod = input.levyMethod ?? 'percentage';
  if (!isFiniteNumber(input.fuelBurnPerHour)) e.push({ field: 'fuelBurnPerHour', message: 'Enter the fuel burn rate.' });
  else if (input.fuelBurnPerHour < 0) e.push({ field: 'fuelBurnPerHour', message: "Fuel burn rate can't be less than 0." });
  if (!isFiniteNumber(input.hours)) e.push({ field: 'hours', message: 'Enter the hours.' });
  else if (input.hours < 0) e.push({ field: 'hours', message: "Hours can't be less than 0." });
  if (!isFiniteNumber(input.fuelPrice)) e.push({ field: 'fuelPrice', message: 'Enter the fuel price.' });
  else if (input.fuelPrice < 0) e.push({ field: 'fuelPrice', message: "Fuel price can't be less than 0." });
  if (has(input.machineCharges) && (!isFiniteNumber(input.machineCharges) || input.machineCharges < 0)) {
    e.push({ field: 'machineCharges', message: "Machine charges can't be less than 0." });
  }
  if (method === 'percentage' && has(input.levyPercent) && (!isFiniteNumber(input.levyPercent) || input.levyPercent < 0)) {
    e.push({ field: 'levyPercent', message: "Levy percentage can't be less than 0." });
  }
  if (method === 'budgeted' && has(input.budgetedFuelRate) && (!isFiniteNumber(input.budgetedFuelRate) || input.budgetedFuelRate < 0)) {
    e.push({ field: 'budgetedFuelRate', message: "Budgeted fuel rate can't be less than 0." });
  }
  if (e.length > 0) return { ok: false, errors: e };

  const litres = input.fuelBurnPerHour * input.hours;
  const fuelCost = litres * input.fuelPrice;

  let levy: number | null = null;
  if (method === 'percentage') {
    if (has(input.levyPercent) && has(input.machineCharges)) levy = (input.machineCharges * input.levyPercent) / 100;
  } else if (has(input.budgetedFuelRate)) {
    levy = litres * (input.fuelPrice - input.budgetedFuelRate);
  }

  const charges = has(input.machineCharges) ? input.machineCharges : null;
  const withLevy = charges !== null && levy !== null ? charges + levy : null;

  return {
    ok: true,
    value: {
      litres: round(litres, 2),
      fuelCost: round(fuelCost, 2),
      levyMethod: method,
      fuelLevy: levy === null ? null : round(levy, 2),
      levyPerHour: levy !== null && input.hours > 0 ? round(levy / input.hours, 2) : null,
      fuelCostPerHour: round(input.fuelBurnPerHour * input.fuelPrice, 2),
      chargesWithLevy: withLevy === null ? null : round(withLevy, 2),
      chargesWithLevyLessFuel: withLevy === null ? null : round(withLevy - fuelCost, 2),
    },
  };
}
