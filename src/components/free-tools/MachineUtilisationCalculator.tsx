'use client';

import { useMemo, useState } from 'react';
import { calculateMachineUtilisation, MACHINE_UTILISATION_EXAMPLE } from '@/lib/calculators/machineUtilisation';
import { formatAud, formatNumber, parseInput } from '@/lib/calculators/shared';
import { CalculatorShell, ErrorList, NumberField, ResultPanel, ResultRow } from './CalculatorFields';

type Key = 'hoursAvailable' | 'hoursWorked' | 'targetHours' | 'hoursCharged' | 'costPerHour';
type FormState = Record<Key, string>;

function exampleState(): FormState {
  const e = MACHINE_UTILISATION_EXAMPLE;
  return {
    hoursAvailable: String(e.hoursAvailable),
    hoursWorked: String(e.hoursWorked),
    targetHours: String(e.targetHours ?? ''),
    hoursCharged: String(e.hoursCharged ?? ''),
    costPerHour: String(e.costPerHour ?? ''),
  };
}

const req = (s: string) => parseInput(s) ?? Number.NaN;
const opt = (s: string) => (s.trim() === '' ? null : parseInput(s) ?? Number.NaN);

export default function MachineUtilisationCalculator() {
  const [form, setForm] = useState<FormState>(exampleState);
  const set = (key: Key) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const result = useMemo(
    () =>
      calculateMachineUtilisation({
        hoursAvailable: req(form.hoursAvailable),
        hoursWorked: req(form.hoursWorked),
        targetHours: opt(form.targetHours),
        hoursCharged: opt(form.hoursCharged),
        costPerHour: opt(form.costPerHour),
      }),
    [form],
  );

  return (
    <CalculatorShell
      title="Machine utilisation calculator"
      onReset={() => setForm(exampleState())}
      inputs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberField label="Hours available" unit="hours" hint="Shift or rostered hours in the period, for one machine." value={form.hoursAvailable} onChange={set('hoursAvailable')} />
          <NumberField label="Hours worked" unit="hours" hint="Hours the machine actually worked in the same period." value={form.hoursWorked} onChange={set('hoursWorked')} />
          <NumberField label="Target hours" unit="hours" optional value={form.targetHours} onChange={set('targetHours')} />
          <NumberField label="Hours charged to clients" unit="hours" optional value={form.hoursCharged} onChange={set('hoursCharged')} />
          <NumberField label="Cost per available hour" unit="$" optional hint="Owning and running cost per hour, if you want a cost for idle time." value={form.costPerHour} onChange={set('costPerHour')} />
        </div>
      }
      results={
        <ResultPanel>
          {result.ok ? (
            <>
              <div className="mb-3 rounded-xl bg-white p-4 ring-1 ring-orange-100">
                <p className="text-sm text-gray-600">Utilisation</p>
                <p className="text-3xl font-semibold tracking-tight text-[#1E1E1E]">{formatNumber(result.value.utilisationPercent, 1)}%</p>
              </div>
              <ResultRow label="Idle hours" value={formatNumber(result.value.idleHours)} />
              <ResultRow label="Idle share of available hours" value={`${formatNumber(result.value.idlePercent, 1)}%`} />
              {result.value.targetPercent !== null ? <ResultRow label="Worked against target" value={`${formatNumber(result.value.targetPercent, 1)}%`} /> : null}
              {result.value.unchargedHours !== null ? <ResultRow label="Worked but not charged" value={`${formatNumber(result.value.unchargedHours)} h`} /> : null}
              {result.value.chargedShareOfWorkedPercent !== null ? <ResultRow label="Worked hours that were charged" value={`${formatNumber(result.value.chargedShareOfWorkedPercent, 1)}%`} /> : null}
              {result.value.idleCost !== null ? <ResultRow label="Cost of idle hours" value={formatAud(result.value.idleCost)} /> : null}
            </>
          ) : (
            <ErrorList messages={result.errors.map((e) => e.message)} />
          )}
        </ResultPanel>
      }
    />
  );
}
