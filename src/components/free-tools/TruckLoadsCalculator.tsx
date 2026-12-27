'use client';

import { useMemo, useState } from 'react';
import { calculateTruckLoads, TRUCK_LOADS_EXAMPLE } from '@/lib/calculators/truckLoads';
import { formatNumber, parseInput } from '@/lib/calculators/shared';
import { CalculatorShell, ErrorList, NumberField, ResultPanel, ResultRow } from './CalculatorFields';

type Key = 'bankCubicMetres' | 'bulkingPercent' | 'bankDensityTonnesPerM3' | 'truckVolumeM3' | 'truckPayloadTonnes';
type FormState = Record<Key, string>;

function exampleState(): FormState {
  const e = TRUCK_LOADS_EXAMPLE;
  return {
    bankCubicMetres: String(e.bankCubicMetres),
    bulkingPercent: String(e.bulkingPercent),
    bankDensityTonnesPerM3: String(e.bankDensityTonnesPerM3 ?? ''),
    truckVolumeM3: String(e.truckVolumeM3),
    truckPayloadTonnes: String(e.truckPayloadTonnes ?? ''),
  };
}

const req = (s: string) => parseInput(s) ?? Number.NaN;
const opt = (s: string) => (s.trim() === '' ? null : parseInput(s) ?? Number.NaN);

export default function TruckLoadsCalculator() {
  const [form, setForm] = useState<FormState>(exampleState);
  const set = (key: Key) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const result = useMemo(
    () =>
      calculateTruckLoads({
        bankCubicMetres: req(form.bankCubicMetres),
        bulkingPercent: req(form.bulkingPercent),
        bankDensityTonnesPerM3: opt(form.bankDensityTonnesPerM3),
        truckVolumeM3: req(form.truckVolumeM3),
        truckPayloadTonnes: opt(form.truckPayloadTonnes),
      }),
    [form],
  );

  const limited =
    result.ok && result.value.limitedBy === 'weight'
      ? 'Weight limits the load count.'
      : result.ok && result.value.limitedBy === 'either'
        ? 'Volume and weight give the same load count.'
        : 'Volume limits the load count.';

  return (
    <CalculatorShell
      title="Truck loads calculator"
      onReset={() => setForm(exampleState())}
      inputs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberField label="Volume in the ground" unit="bank m3" hint="Measured before digging." value={form.bankCubicMetres} onChange={set('bankCubicMetres')} />
          <NumberField label="Bulking when dug" unit="%" hint="How much the material swells once it is dug and loaded." value={form.bulkingPercent} onChange={set('bulkingPercent')} />
          <NumberField label="Truck body volume" unit="loose m3" value={form.truckVolumeM3} onChange={set('truckVolumeM3')} />
          <NumberField label="Density in the ground" unit="t per bank m3" optional hint="Fill in both weight fields to check payload as well." value={form.bankDensityTonnesPerM3} onChange={set('bankDensityTonnesPerM3')} />
          <NumberField label="Truck payload" unit="tonnes" optional value={form.truckPayloadTonnes} onChange={set('truckPayloadTonnes')} />
        </div>
      }
      results={
        <ResultPanel>
          {result.ok ? (
            <>
              <div className="mb-3 rounded-xl bg-white p-4 ring-1 ring-orange-100">
                <p className="text-sm text-gray-600">Truck loads needed</p>
                <p className="text-3xl font-semibold tracking-tight text-[#1E1E1E]">{formatNumber(result.value.loadsNeeded, 0)}</p>
                <p className="mt-1 text-sm text-gray-600">{limited}</p>
              </div>
              <ResultRow label="Loose volume" value={`${formatNumber(result.value.looseCubicMetres)} m3`} />
              {result.value.tonnes !== null ? <ResultRow label="Weight" value={`${formatNumber(result.value.tonnes)} t`} /> : null}
              <ResultRow label="Loads by volume" value={formatNumber(result.value.loadsByVolume)} />
              {result.value.loadsByWeight !== null ? <ResultRow label="Loads by weight" value={formatNumber(result.value.loadsByWeight)} /> : null}
              <ResultRow label="Average loose volume per load" value={`${formatNumber(result.value.averageLooseM3PerLoad)} m3`} />
            </>
          ) : (
            <ErrorList messages={result.errors.map((e) => e.message)} />
          )}
        </ResultPanel>
      }
    />
  );
}
