'use client';

import { useMemo, useState } from 'react';
import { calculateFuelUseAndLevy, FUEL_USE_AND_LEVY_EXAMPLE, FuelLevyMethod } from '@/lib/calculators/fuelUseAndLevy';
import { formatAud, formatNumber, parseInput } from '@/lib/calculators/shared';
import { CalculatorShell, ChoiceGroup, ErrorList, NumberField, ResultPanel, ResultRow } from './CalculatorFields';

type Key = 'fuelBurnPerHour' | 'hours' | 'fuelPrice' | 'machineCharges' | 'levyPercent' | 'budgetedFuelRate';
type FormState = Record<Key, string>;

function exampleState(): FormState {
  const e = FUEL_USE_AND_LEVY_EXAMPLE;
  return {
    fuelBurnPerHour: String(e.fuelBurnPerHour),
    hours: String(e.hours),
    fuelPrice: String(e.fuelPrice),
    machineCharges: String(e.machineCharges ?? ''),
    levyPercent: String(e.levyPercent ?? ''),
    budgetedFuelRate: String(e.budgetedFuelRate ?? ''),
  };
}

const req = (s: string) => parseInput(s) ?? Number.NaN;
const opt = (s: string) => (s.trim() === '' ? null : parseInput(s) ?? Number.NaN);

export default function FuelUseAndLevyCalculator() {
  const [form, setForm] = useState<FormState>(exampleState);
  const [method, setMethod] = useState<FuelLevyMethod>('percentage');
  const set = (key: Key) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const result = useMemo(
    () =>
      calculateFuelUseAndLevy({
        fuelBurnPerHour: req(form.fuelBurnPerHour),
        hours: req(form.hours),
        fuelPrice: req(form.fuelPrice),
        machineCharges: opt(form.machineCharges),
        levyMethod: method,
        levyPercent: opt(form.levyPercent),
        budgetedFuelRate: opt(form.budgetedFuelRate),
      }),
    [form, method],
  );

  return (
    <CalculatorShell
      title="Fuel use and fuel levy calculator"
      onReset={() => {
        setForm(exampleState());
        setMethod('percentage');
      }}
      inputs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberField label="Fuel burn rate" unit="L/hour" hint="Litres the machine burns per hour." value={form.fuelBurnPerHour} onChange={set('fuelBurnPerHour')} />
          <NumberField label="Hours" unit="hours" hint="Hours the machine ran in the period." value={form.hours} onChange={set('hours')} />
          <NumberField label="Fuel price" unit="$/L" value={form.fuelPrice} onChange={set('fuelPrice')} />
          <NumberField label="Machine charges" unit="$" optional hint="Machine charges for the period, if you want the levy as a percentage or a total." value={form.machineCharges} onChange={set('machineCharges')} />
          <div className="sm:col-span-2">
            <ChoiceGroup<FuelLevyMethod>
              label="Fuel levy method"
              value={method}
              options={[
                { value: 'percentage', label: 'Percentage of charges' },
                { value: 'budgeted', label: 'Against a budgeted fuel rate' },
              ]}
              onChange={setMethod}
            />
          </div>
          {method === 'percentage' ? (
            <NumberField label="Levy percentage" unit="%" optional hint="For example 10 or 11." value={form.levyPercent} onChange={set('levyPercent')} />
          ) : (
            <NumberField label="Budgeted fuel rate" unit="$/L" optional hint="The fuel rate built into your rates." value={form.budgetedFuelRate} onChange={set('budgetedFuelRate')} />
          )}
        </div>
      }
      results={
        <ResultPanel>
          {result.ok ? (
            <>
              <div className="mb-3 rounded-xl bg-white p-4 ring-1 ring-orange-100">
                <p className="text-sm text-gray-600">Fuel used</p>
                <p className="text-3xl font-semibold tracking-tight text-[#1E1E1E]">{formatNumber(result.value.litres)} L</p>
              </div>
              <ResultRow label="Fuel cost" value={formatAud(result.value.fuelCost)} strong />
              <ResultRow label="Fuel cost per hour" value={formatAud(result.value.fuelCostPerHour)} />
              {result.value.fuelLevy !== null ? (
                <ResultRow label={method === 'percentage' ? 'Fuel levy (percentage)' : 'Fuel levy (against budgeted rate)'} value={formatAud(result.value.fuelLevy)} strong />
              ) : null}
              {result.value.levyPerHour !== null ? <ResultRow label="Fuel levy per hour" value={formatAud(result.value.levyPerHour)} /> : null}
              {result.value.chargesWithLevy !== null ? <ResultRow label="Machine charges plus fuel levy" value={formatAud(result.value.chargesWithLevy)} /> : null}
              {result.value.chargesWithLevyLessFuel !== null ? <ResultRow label="Machine charges plus levy, less fuel cost" value={formatAud(result.value.chargesWithLevyLessFuel)} /> : null}
            </>
          ) : (
            <ErrorList messages={result.errors.map((e) => e.message)} />
          )}
        </ResultPanel>
      }
    />
  );
}
