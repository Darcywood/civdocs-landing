/**
 * Machine utilisation calculator.
 *
 * Utilisation = hours worked / hours available x 100.
 * Optional fields compare worked hours with a target, show hours worked but not charged,
 * and put a cost on idle hours.
 */
import { CalcError, CalcResult, isFiniteNumber, round } from './shared';

export interface MachineUtilisationInput {
  /** Hours the machine was available in the period (for example rostered or shift hours). */
  hoursAvailable: number;
  /** Hours the machine actually worked in the period. */
  hoursWorked: number;
  /** Optional target hours for the period. */
  targetHours?: number | null;
  /** Optional hours that were charged to a client in the period. */
  hoursCharged?: number | null;
  /** Optional cost of owning and running the machine per available hour, AUD. */
  costPerHour?: number | null;
}

export interface MachineUtilisationResult {
  utilisationPercent: number;
  idleHours: number;
  idlePercent: number;
  targetPercent: number | null;
  unchargedHours: number | null;
  chargedShareOfWorkedPercent: number | null;
  idleCost: number | null;
}

export const MACHINE_UTILISATION_EXAMPLE: MachineUtilisationInput = {
  hoursAvailable: 200,
  hoursWorked: 150,
  targetHours: 170,
  hoursCharged: 140,
  costPerHour: 45,
};

const has = (v: number | null | undefined): v is number => v !== null && v !== undefined;

export function calculateMachineUtilisation(input: MachineUtilisationInput): CalcResult<MachineUtilisationResult> {
  const e: CalcError[] = [];
  if (!isFiniteNumber(input.hoursAvailable)) e.push({ field: 'hoursAvailable', message: 'Enter the hours available.' });
  else if (input.hoursAvailable <= 0) e.push({ field: 'hoursAvailable', message: 'Hours available must be more than 0.' });
  if (!isFiniteNumber(input.hoursWorked)) e.push({ field: 'hoursWorked', message: 'Enter the hours worked.' });
  else if (input.hoursWorked < 0) e.push({ field: 'hoursWorked', message: "Hours worked can't be less than 0." });
  if (isFiniteNumber(input.hoursAvailable) && isFiniteNumber(input.hoursWorked) && input.hoursWorked > input.hoursAvailable) {
    e.push({ field: 'hoursWorked', message: "Hours worked can't be more than hours available." });
  }
  if (has(input.targetHours)) {
    if (!isFiniteNumber(input.targetHours) || input.targetHours <= 0) e.push({ field: 'targetHours', message: 'Target hours must be more than 0, or left blank.' });
  }
  if (has(input.hoursCharged)) {
    if (!isFiniteNumber(input.hoursCharged) || input.hoursCharged < 0) e.push({ field: 'hoursCharged', message: "Hours charged can't be less than 0." });
    else if (isFiniteNumber(input.hoursWorked) && input.hoursCharged > input.hoursWorked) e.push({ field: 'hoursCharged', message: "Hours charged can't be more than hours worked." });
  }
  if (has(input.costPerHour)) {
    if (!isFiniteNumber(input.costPerHour) || input.costPerHour < 0) e.push({ field: 'costPerHour', message: "Cost per hour can't be less than 0." });
  }
  if (e.length > 0) return { ok: false, errors: e };

  const idle = input.hoursAvailable - input.hoursWorked;
  return {
    ok: true,
    value: {
      utilisationPercent: round((input.hoursWorked / input.hoursAvailable) * 100, 1),
      idleHours: round(idle, 2),
      idlePercent: round((idle / input.hoursAvailable) * 100, 1),
      targetPercent: has(input.targetHours) ? round((input.hoursWorked / input.targetHours) * 100, 1) : null,
      unchargedHours: has(input.hoursCharged) ? round(input.hoursWorked - input.hoursCharged, 2) : null,
      chargedShareOfWorkedPercent:
        has(input.hoursCharged) && input.hoursWorked > 0 ? round((input.hoursCharged / input.hoursWorked) * 100, 1) : null,
      idleCost: has(input.costPerHour) ? round(idle * input.costPerHour, 2) : null,
    },
  };
}
