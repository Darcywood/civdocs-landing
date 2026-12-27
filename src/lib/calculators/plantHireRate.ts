/**
 * Wet and dry plant hire rate calculator.
 *
 * Works out an hourly cost for one machine from the owner's own figures, then adds
 * overhead and a markup (or a target margin) to give an hourly and daily rate.
 * All inputs are the user's own numbers. CivDocs does not supply market rates.
 */
import { CalcError, CalcResult, isFiniteNumber, round } from './shared';

export type HireType = 'wet' | 'dry';
export type PricingMethod = 'markup' | 'margin';

export interface PlantHireRateInput {
  hireType: HireType;
  /** Purchase price of the machine, AUD. */
  purchasePrice: number;
  /** Expected resale or trade value at the end of its life, AUD. */
  residualValue: number;
  /** Years the machine is kept before sale. */
  lifeYears: number;
  /** Hours per year the machine is expected to be charged out. */
  chargeableHoursPerYear: number;
  /** Yearly finance or interest rate, percent. Use 0 if the machine is owned outright. */
  financeRatePercent: number;
  /** Insurance and registration per year, AUD. */
  insuranceAndRegoPerYear: number;
  /** Fuel used per hour, litres. */
  fuelLitresPerHour: number;
  /** Fuel price, AUD per litre. */
  fuelPricePerLitre: number;
  /** Servicing, repairs and parts per hour, AUD. */
  maintenancePerHour: number;
  /** Tyres, tracks, cutting edges and other wear parts per hour, AUD. */
  wearPartsPerHour: number;
  /** Operator cost per hour including on-costs, AUD. Wet hire only. */
  operatorCostPerHour: number;
  /** Overhead added to the hourly cost, percent. */
  overheadPercent: number;
  pricingMethod: PricingMethod;
  /** Markup on cost, percent, when pricingMethod is 'markup'. */
  markupPercent: number;
  /** Target margin on the selling rate, percent, when pricingMethod is 'margin'. Must be under 100. */
  marginPercent: number;
  /** Hours charged per day, used for the daily rate. */
  hoursChargedPerDay: number;
}

export interface PlantHireRateBreakdown {
  depreciationPerHour: number;
  financePerHour: number;
  insuranceAndRegoPerHour: number;
  fuelPerHour: number;
  maintenancePerHour: number;
  wearPartsPerHour: number;
  operatorPerHour: number;
  costPerHour: number;
  overheadPerHour: number;
  costWithOverheadPerHour: number;
  profitPerHour: number;
  hourlyRate: number;
  dailyRate: number;
}

export const PLANT_HIRE_RATE_EXAMPLE: PlantHireRateInput = {
  hireType: 'wet',
  purchasePrice: 400000,
  residualValue: 120000,
  lifeYears: 8,
  chargeableHoursPerYear: 1200,
  financeRatePercent: 7,
  insuranceAndRegoPerYear: 6000,
  fuelLitresPerHour: 18,
  fuelPricePerLitre: 1.9,
  maintenancePerHour: 15,
  wearPartsPerHour: 8,
  operatorCostPerHour: 60,
  overheadPercent: 10,
  pricingMethod: 'markup',
  markupPercent: 20,
  marginPercent: 20,
  hoursChargedPerDay: 8,
};

function check(errors: CalcError[], field: string, value: number, label: string, opts: { min?: number; max?: number; positive?: boolean } = {}) {
  if (!isFiniteNumber(value)) {
    errors.push({ field, message: `Enter ${label}.` });
    return;
  }
  if (opts.positive && value <= 0) {
    errors.push({ field, message: `${label} must be more than 0.` });
    return;
  }
  if (opts.min !== undefined && value < opts.min) {
    errors.push({ field, message: `${label} can't be less than ${opts.min}.` });
  }
  if (opts.max !== undefined && value >= opts.max) {
    errors.push({ field, message: `${label} must be less than ${opts.max}.` });
  }
}

export function validatePlantHireRate(input: PlantHireRateInput): CalcError[] {
  const e: CalcError[] = [];
  check(e, 'purchasePrice', input.purchasePrice, 'the purchase price', { positive: true });
  check(e, 'residualValue', input.residualValue, 'the resale value', { min: 0 });
  if (isFiniteNumber(input.purchasePrice) && isFiniteNumber(input.residualValue) && input.residualValue > input.purchasePrice) {
    e.push({ field: 'residualValue', message: "The resale value can't be more than the purchase price." });
  }
  check(e, 'lifeYears', input.lifeYears, 'the years kept', { positive: true });
  check(e, 'chargeableHoursPerYear', input.chargeableHoursPerYear, 'the chargeable hours per year', { positive: true });
  check(e, 'financeRatePercent', input.financeRatePercent, 'the finance rate', { min: 0 });
  check(e, 'insuranceAndRegoPerYear', input.insuranceAndRegoPerYear, 'insurance and registration per year', { min: 0 });
  check(e, 'fuelLitresPerHour', input.fuelLitresPerHour, 'fuel litres per hour', { min: 0 });
  check(e, 'fuelPricePerLitre', input.fuelPricePerLitre, 'the fuel price', { min: 0 });
  check(e, 'maintenancePerHour', input.maintenancePerHour, 'maintenance per hour', { min: 0 });
  check(e, 'wearPartsPerHour', input.wearPartsPerHour, 'wear parts per hour', { min: 0 });
  if (input.hireType === 'wet') {
    check(e, 'operatorCostPerHour', input.operatorCostPerHour, 'the operator cost per hour', { min: 0 });
  }
  check(e, 'overheadPercent', input.overheadPercent, 'the overhead percentage', { min: 0 });
  if (input.pricingMethod === 'markup') {
    check(e, 'markupPercent', input.markupPercent, 'the markup percentage', { min: 0 });
  } else {
    check(e, 'marginPercent', input.marginPercent, 'the margin percentage', { min: 0, max: 100 });
  }
  check(e, 'hoursChargedPerDay', input.hoursChargedPerDay, 'the hours charged per day', { positive: true });
  return e;
}

export function calculatePlantHireRate(input: PlantHireRateInput): CalcResult<PlantHireRateBreakdown> {
  const errors = validatePlantHireRate(input);
  if (errors.length > 0) return { ok: false, errors };

  const lifetimeHours = input.lifeYears * input.chargeableHoursPerYear;
  const depreciation = (input.purchasePrice - input.residualValue) / lifetimeHours;
  const averageValue = (input.purchasePrice + input.residualValue) / 2;
  const finance = (averageValue * (input.financeRatePercent / 100)) / input.chargeableHoursPerYear;
  const insurance = input.insuranceAndRegoPerYear / input.chargeableHoursPerYear;
  const fuel = input.fuelLitresPerHour * input.fuelPricePerLitre;
  const operator = input.hireType === 'wet' ? input.operatorCostPerHour : 0;

  const cost = depreciation + finance + insurance + fuel + input.maintenancePerHour + input.wearPartsPerHour + operator;
  const withOverhead = cost * (1 + input.overheadPercent / 100);
  const hourly =
    input.pricingMethod === 'markup'
      ? withOverhead * (1 + input.markupPercent / 100)
      : withOverhead / (1 - input.marginPercent / 100);

  return {
    ok: true,
    value: {
      depreciationPerHour: round(depreciation),
      financePerHour: round(finance),
      insuranceAndRegoPerHour: round(insurance),
      fuelPerHour: round(fuel),
      maintenancePerHour: round(input.maintenancePerHour),
      wearPartsPerHour: round(input.wearPartsPerHour),
      operatorPerHour: round(operator),
      costPerHour: round(cost),
      overheadPerHour: round(withOverhead - cost),
      costWithOverheadPerHour: round(withOverhead),
      profitPerHour: round(hourly - withOverhead),
      hourlyRate: round(hourly),
      dailyRate: round(hourly * input.hoursChargedPerDay),
    },
  };
}
