/**
 * Machine profitability calculator.
 *
 * Revenue = charged hours x hourly rate + attachments and other charges.
 * Fuel cost = fuel burn (L/h) x hours run x fuel price.
 * Costs = repayments or hire-in cost + fuel cost + servicing and maintenance + other costs.
 * Profit = revenue - costs.
 */
import { CalcError, CalcResult, isFiniteNumber, round } from './shared';

export interface MachineProfitabilityInput {
  /** Hours charged to clients in the period. */
  chargedHours: number;
  /** Hourly charge-out rate, AUD. */
  hourlyRate: number;
  /** Attachments and other charges in the period, AUD. Optional. */
  attachmentsAndCharges?: number | null;
  /** Hours the machine ran in the period, used for fuel. Optional, defaults to charged hours. */
  hoursRun?: number | null;
  /** Fuel burn rate, litres per hour. Optional. */
  fuelBurnPerHour?: number | null;
  /** Fuel price, AUD per litre. Optional. */
  fuelPrice?: number | null;
  /** Repayments if financed, or the hire-in cost if hired in, for the period, AUD. Optional. */
  repaymentsOrHireIn?: number | null;
  /** Servicing and maintenance costs in the period, AUD. Optional. */
  servicingAndMaintenance?: number | null;
  /** Other costs in the period, AUD. Optional. */
  otherCosts?: number | null;
}

export interface MachineProfitabilityResult {
  hireRevenue: number;
  attachmentsAndCharges: number;
  revenue: number;
  hoursRun: number;
  fuelLitres: number;
  fuelCost: number;
  repaymentsOrHireIn: number;
  servicingAndMaintenance: number;
  otherCosts: number;
  totalCosts: number;
  profit: number;
  marginPercent: number | null;
  profitPerChargedHour: number | null;
  breakEvenHourlyRate: number | null;
}

export const MACHINE_PROFITABILITY_EXAMPLE: MachineProfitabilityInput = {
  chargedHours: 140,
  hourlyRate: 165,
  attachmentsAndCharges: 1200,
  hoursRun: 150,
  fuelBurnPerHour: 18,
  fuelPrice: 1.85,
  repaymentsOrHireIn: 6500,
  servicingAndMaintenance: 1800,
  otherCosts: 0,
};

const has = (v: number | null | undefined): v is number => v !== null && v !== undefined;

function checkOptional(e: CalcError[], field: string, v: number | null | undefined, label: string) {
  if (has(v) && (!isFiniteNumber(v) || v < 0)) e.push({ field, message: `${label} can't be less than 0.` });
}

export function calculateMachineProfitability(input: MachineProfitabilityInput): CalcResult<MachineProfitabilityResult> {
  const e: CalcError[] = [];
  if (!isFiniteNumber(input.chargedHours)) e.push({ field: 'chargedHours', message: 'Enter the hours charged.' });
  else if (input.chargedHours < 0) e.push({ field: 'chargedHours', message: "Hours charged can't be less than 0." });
  if (!isFiniteNumber(input.hourlyRate)) e.push({ field: 'hourlyRate', message: 'Enter the hourly rate.' });
  else if (input.hourlyRate < 0) e.push({ field: 'hourlyRate', message: "Hourly rate can't be less than 0." });
  checkOptional(e, 'attachmentsAndCharges', input.attachmentsAndCharges, 'Attachments and other charges');
  checkOptional(e, 'hoursRun', input.hoursRun, 'Hours run');
  checkOptional(e, 'fuelBurnPerHour', input.fuelBurnPerHour, 'Fuel burn rate');
  checkOptional(e, 'fuelPrice', input.fuelPrice, 'Fuel price');
  checkOptional(e, 'repaymentsOrHireIn', input.repaymentsOrHireIn, 'Repayments or hire-in cost');
  checkOptional(e, 'servicingAndMaintenance', input.servicingAndMaintenance, 'Servicing and maintenance');
  checkOptional(e, 'otherCosts', input.otherCosts, 'Other costs');
  if (e.length > 0) return { ok: false, errors: e };

  const attachments = input.attachmentsAndCharges ?? 0;
  const hoursRun = input.hoursRun ?? input.chargedHours;
  const burn = input.fuelBurnPerHour ?? 0;
  const price = input.fuelPrice ?? 0;
  const repayments = input.repaymentsOrHireIn ?? 0;
  const servicing = input.servicingAndMaintenance ?? 0;
  const other = input.otherCosts ?? 0;

  const hireRevenue = input.chargedHours * input.hourlyRate;
  const revenue = hireRevenue + attachments;
  const fuelLitres = burn * hoursRun;
  const fuelCost = fuelLitres * price;
  const totalCosts = repayments + fuelCost + servicing + other;
  const profit = revenue - totalCosts;

  return {
    ok: true,
    value: {
      hireRevenue: round(hireRevenue, 2),
      attachmentsAndCharges: round(attachments, 2),
      revenue: round(revenue, 2),
      hoursRun: round(hoursRun, 2),
      fuelLitres: round(fuelLitres, 2),
      fuelCost: round(fuelCost, 2),
      repaymentsOrHireIn: round(repayments, 2),
      servicingAndMaintenance: round(servicing, 2),
      otherCosts: round(other, 2),
      totalCosts: round(totalCosts, 2),
      profit: round(profit, 2),
      marginPercent: revenue > 0 ? round((profit / revenue) * 100, 1) : null,
      profitPerChargedHour: input.chargedHours > 0 ? round(profit / input.chargedHours, 2) : null,
      breakEvenHourlyRate:
        input.chargedHours > 0 ? round(Math.max(totalCosts - attachments, 0) / input.chargedHours, 2) : null,
    },
  };
}
