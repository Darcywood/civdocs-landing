'use client';

import { useMemo, useState } from 'react';
import { calculateMachineProfitability, MACHINE_PROFITABILITY_EXAMPLE } from '@/lib/calculators/machineProfitability';
import { formatAud, formatNumber, parseInput } from '@/lib/calculators/shared';
import { CalculatorShell, ErrorList, NumberField, ResultPanel, ResultRow } from './CalculatorFields';

type Key =
  | 'chargedHours'
  | 'hourlyRate'
  | 'attachmentsAndCharges'
  | 'hoursRun'
  | 'fuelBurnPerHour'
  | 'fuelPrice'
  | 'repaymentsOrHireIn'
  | 'servicingAndMaintenance'
  | 'otherCosts';
type FormState = Record<Key, string>;

function exampleState(): FormState {
  const e = MACHINE_PROFITABILITY_EXAMPLE;
  return {
    chargedHours: String(e.chargedHours),
    hourlyRate: String(e.hourlyRate),
    attachmentsAndCharges: String(e.attachmentsAndCharges ?? ''),
    hoursRun: String(e.hoursRun ?? ''),
    fuelBurnPerHour: String(e.fuelBurnPerHour ?? ''),
    fuelPrice: String(e.fuelPrice ?? ''),
    repaymentsOrHireIn: String(e.repaymentsOrHireIn ?? ''),
    servicingAndMaintenance: String(e.servicingAndMaintenance ?? ''),
    otherCosts: String(e.otherCosts ?? ''),
  };
}

const req = (s: string) => parseInput(s) ?? Number.NaN;
const opt = (s: string) => (s.trim() === '' ? null : parseInput(s) ?? Number.NaN);

export default function MachineProfitabilityCalculator() {
  const [form, setForm] = useState<FormState>(exampleState);
  const set = (key: Key) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const result = useMemo(
    () =>
      calculateMachineProfitability({
        chargedHours: req(form.chargedHours),
        hourlyRate: req(form.hourlyRate),
        attachmentsAndCharges: opt(form.attachmentsAndCharges),
        hoursRun: opt(form.hoursRun),
        fuelBurnPerHour: opt(form.fuelBurnPerHour),
        fuelPrice: opt(form.fuelPrice),
        repaymentsOrHireIn: opt(form.repaymentsOrHireIn),
        servicingAndMaintenance: opt(form.servicingAndMaintenance),
        otherCosts: opt(form.otherCosts),
      }),
    [form],
  );

  return (
    <CalculatorShell
      title="Machine profitability calculator"
      onReset={() => setForm(exampleState())}
      inputs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <NumberField label="Hours charged" unit="hours" hint="Hours charged to clients in the period, for one machine." value={form.chargedHours} onChange={set('chargedHours')} />
          <NumberField label="Hourly rate" unit="$/hour" hint="The rate you charge for the machine." value={form.hourlyRate} onChange={set('hourlyRate')} />
          <NumberField label="Attachments and other charges" unit="$" optional value={form.attachmentsAndCharges} onChange={set('attachmentsAndCharges')} />
          <NumberField label="Hours run" unit="hours" optional hint="Hours the machine ran, for fuel. Leave blank to use hours charged." value={form.hoursRun} onChange={set('hoursRun')} />
          <NumberField label="Fuel burn rate" unit="L/hour" optional value={form.fuelBurnPerHour} onChange={set('fuelBurnPerHour')} />
          <NumberField label="Fuel price" unit="$/L" optional value={form.fuelPrice} onChange={set('fuelPrice')} />
          <NumberField label="Repayments or hire-in cost" unit="$" optional hint="For the same period. Leave blank if the machine is owned outright." value={form.repaymentsOrHireIn} onChange={set('repaymentsOrHireIn')} />
          <NumberField label="Servicing and maintenance" unit="$" optional value={form.servicingAndMaintenance} onChange={set('servicingAndMaintenance')} />
          <NumberField label="Other costs" unit="$" optional value={form.otherCosts} onChange={set('otherCosts')} />
        </div>
      }
      results={
        <ResultPanel>
          {result.ok ? (
            <>
              <div className="mb-3 rounded-xl bg-white p-4 ring-1 ring-orange-100">
                <p className="text-sm text-gray-600">{result.value.profit < 0 ? 'Loss for the period' : 'Profit for the period'}</p>
                <p className="text-3xl font-semibold tracking-tight text-[#1E1E1E]">{formatAud(result.value.profit)}</p>
              </div>
              <ResultRow label="Hire revenue (hours charged x hourly rate)" value={formatAud(result.value.hireRevenue)} />
              <ResultRow label="Attachments and other charges" value={formatAud(result.value.attachmentsAndCharges)} />
              <ResultRow label="Total revenue" value={formatAud(result.value.revenue)} strong />
              <ResultRow label="Fuel used" value={`${formatNumber(result.value.fuelLitres)} L`} />
              <ResultRow label="Fuel cost" value={formatAud(result.value.fuelCost)} />
              <ResultRow label="Repayments or hire-in cost" value={formatAud(result.value.repaymentsOrHireIn)} />
              <ResultRow label="Servicing and maintenance" value={formatAud(result.value.servicingAndMaintenance)} />
              <ResultRow label="Other costs" value={formatAud(result.value.otherCosts)} />
              <ResultRow label="Total costs" value={formatAud(result.value.totalCosts)} strong />
              {result.value.marginPercent !== null ? <ResultRow label="Profit margin" value={`${formatNumber(result.value.marginPercent, 1)}%`} /> : null}
              {result.value.profitPerChargedHour !== null ? <ResultRow label="Profit per hour charged" value={formatAud(result.value.profitPerChargedHour)} /> : null}
              {result.value.breakEvenHourlyRate !== null ? <ResultRow label="Break-even hourly rate" value={formatAud(result.value.breakEvenHourlyRate)} /> : null}
            </>
          ) : (
            <ErrorList messages={result.errors.map((e) => e.message)} />
          )}
        </ResultPanel>
      }
    />
  );
}
