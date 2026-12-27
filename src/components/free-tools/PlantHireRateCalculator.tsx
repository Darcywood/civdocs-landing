'use client';

import { useMemo, useState } from 'react';
import {
  calculatePlantHireRate,
  HireType,
  PLANT_HIRE_RATE_EXAMPLE,
  PricingMethod,
} from '@/lib/calculators/plantHireRate';
import { formatAud, parseInput } from '@/lib/calculators/shared';
import {
  CalculatorShell,
  ChoiceGroup,
  ErrorList,
  NumberField,
  ResultPanel,
  ResultRow,
} from './CalculatorFields';

type NumericKey =
  | 'purchasePrice'
  | 'residualValue'
  | 'lifeYears'
  | 'chargeableHoursPerYear'
  | 'financeRatePercent'
  | 'insuranceAndRegoPerYear'
  | 'fuelLitresPerHour'
  | 'fuelPricePerLitre'
  | 'maintenancePerHour'
  | 'wearPartsPerHour'
  | 'operatorCostPerHour'
  | 'overheadPercent'
  | 'markupPercent'
  | 'marginPercent'
  | 'hoursChargedPerDay';

type FormState = Record<NumericKey, string> & { hireType: HireType; pricingMethod: PricingMethod };

function exampleState(): FormState {
  const e = PLANT_HIRE_RATE_EXAMPLE;
  return {
    hireType: e.hireType,
    pricingMethod: e.pricingMethod,
    purchasePrice: String(e.purchasePrice),
    residualValue: String(e.residualValue),
    lifeYears: String(e.lifeYears),
    chargeableHoursPerYear: String(e.chargeableHoursPerYear),
    financeRatePercent: String(e.financeRatePercent),
    insuranceAndRegoPerYear: String(e.insuranceAndRegoPerYear),
    fuelLitresPerHour: String(e.fuelLitresPerHour),
    fuelPricePerLitre: String(e.fuelPricePerLitre),
    maintenancePerHour: String(e.maintenancePerHour),
    wearPartsPerHour: String(e.wearPartsPerHour),
    operatorCostPerHour: String(e.operatorCostPerHour),
    overheadPercent: String(e.overheadPercent),
    markupPercent: String(e.markupPercent),
    marginPercent: String(e.marginPercent),
    hoursChargedPerDay: String(e.hoursChargedPerDay),
  };
}

const n = (s: string) => parseInput(s) ?? Number.NaN;

export default function PlantHireRateCalculator() {
  const [form, setForm] = useState<FormState>(exampleState);
  const set = (key: NumericKey) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const result = useMemo(
    () =>
      calculatePlantHireRate({
        hireType: form.hireType,
        pricingMethod: form.pricingMethod,
        purchasePrice: n(form.purchasePrice),
        residualValue: n(form.residualValue),
        lifeYears: n(form.lifeYears),
        chargeableHoursPerYear: n(form.chargeableHoursPerYear),
        financeRatePercent: n(form.financeRatePercent),
        insuranceAndRegoPerYear: n(form.insuranceAndRegoPerYear),
        fuelLitresPerHour: n(form.fuelLitresPerHour),
        fuelPricePerLitre: n(form.fuelPricePerLitre),
        maintenancePerHour: n(form.maintenancePerHour),
        wearPartsPerHour: n(form.wearPartsPerHour),
        operatorCostPerHour: form.hireType === 'wet' ? n(form.operatorCostPerHour) : 0,
        overheadPercent: n(form.overheadPercent),
        markupPercent: n(form.markupPercent),
        marginPercent: n(form.marginPercent),
        hoursChargedPerDay: n(form.hoursChargedPerDay),
      }),
    [form],
  );

  const field = (key: NumericKey, label: string, unit?: string, hint?: string) => (
    <NumberField label={label} unit={unit} hint={hint} value={form[key]} onChange={set(key)} />
  );

  return (
    <CalculatorShell
      title="Wet and dry plant hire rate calculator"
      onReset={() => setForm(exampleState())}
      inputs={
        <div className="space-y-6">
          <ChoiceGroup<HireType>
            label="Hire type"
            value={form.hireType}
            onChange={(hireType) => setForm((f) => ({ ...f, hireType }))}
            options={[
              { value: 'wet', label: 'Wet hire (with operator)' },
              { value: 'dry', label: 'Dry hire (machine only)' },
            ]}
          />
          <div>
            <p className="mb-3 text-sm font-semibold text-[#1E1E1E]">Owning the machine</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {field('purchasePrice', 'Purchase price', '$')}
              {field('residualValue', 'Expected resale value', '$')}
              {field('lifeYears', 'Years kept before sale', 'years')}
              {field('chargeableHoursPerYear', 'Chargeable hours per year', 'hours')}
              {field('financeRatePercent', 'Finance rate per year', '%', 'Use 0 if you own it outright.')}
              {field('insuranceAndRegoPerYear', 'Insurance and registration per year', '$')}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-[#1E1E1E]">Running the machine</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {field('fuelLitresPerHour', 'Fuel used', 'litres per hour')}
              {field('fuelPricePerLitre', 'Fuel price', '$ per litre')}
              {form.hireType === 'dry' ? (
                <p className="text-sm text-gray-600 sm:col-span-2">
                  {"On dry hire the hirer usually supplies the fuel. If that's the case, set fuel to 0."}
                </p>
              ) : null}
              {field('maintenancePerHour', 'Servicing and repairs', '$ per hour')}
              {field('wearPartsPerHour', 'Tyres, tracks and wear parts', '$ per hour')}
              {form.hireType === 'wet' ? field('operatorCostPerHour', 'Operator cost including on-costs', '$ per hour') : null}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-[#1E1E1E]">Overhead and profit</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {field('overheadPercent', 'Overhead', '%', 'Office, yard, admin and other costs not tied to one machine.')}
              <ChoiceGroup<PricingMethod>
                label="Price by"
                value={form.pricingMethod}
                onChange={(pricingMethod) => setForm((f) => ({ ...f, pricingMethod }))}
                options={[
                  { value: 'markup', label: 'Markup on cost' },
                  { value: 'margin', label: 'Target margin' },
                ]}
              />
              {form.pricingMethod === 'markup' ? field('markupPercent', 'Markup', '%') : field('marginPercent', 'Target margin', '%')}
              {field('hoursChargedPerDay', 'Hours charged per day', 'hours')}
            </div>
          </div>
        </div>
      }
      results={
        <ResultPanel>
          {result.ok ? (
            <>
              <div className="mb-3 rounded-xl bg-white p-4 ring-1 ring-orange-100">
                <p className="text-sm text-gray-600">{form.hireType === 'wet' ? 'Wet hire' : 'Dry hire'} hourly rate</p>
                <p className="text-3xl font-semibold tracking-tight text-[#1E1E1E]">{formatAud(result.value.hourlyRate)}</p>
                <p className="mt-1 text-sm text-gray-600">
                  Daily rate for {form.hoursChargedPerDay} hours: <span className="font-semibold text-[#1E1E1E]">{formatAud(result.value.dailyRate)}</span>
                </p>
              </div>
              <ResultRow label="Depreciation" value={formatAud(result.value.depreciationPerHour)} />
              <ResultRow label="Finance" value={formatAud(result.value.financePerHour)} />
              <ResultRow label="Insurance and registration" value={formatAud(result.value.insuranceAndRegoPerHour)} />
              <ResultRow label="Fuel" value={formatAud(result.value.fuelPerHour)} />
              <ResultRow label="Servicing and repairs" value={formatAud(result.value.maintenancePerHour)} />
              <ResultRow label="Wear parts" value={formatAud(result.value.wearPartsPerHour)} />
              {form.hireType === 'wet' ? <ResultRow label="Operator" value={formatAud(result.value.operatorPerHour)} /> : null}
              <ResultRow label="Cost per hour" value={formatAud(result.value.costPerHour)} strong />
              <ResultRow label="Overhead" value={formatAud(result.value.overheadPerHour)} />
              <ResultRow label="Cost with overhead" value={formatAud(result.value.costWithOverheadPerHour)} />
              <ResultRow label="Profit" value={formatAud(result.value.profitPerHour)} />
              <p className="mt-3 text-xs text-gray-500">All figures are per chargeable hour and exclude GST. Float, travel and minimum hire are not included.</p>
            </>
          ) : (
            <ErrorList messages={result.errors.map((e) => e.message)} />
          )}
        </ResultPanel>
      }
    />
  );
}
