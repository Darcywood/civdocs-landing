'use client';

import { ReactNode, useId } from 'react';

export const ESTIMATE_NOTE =
  'Results are estimates based on the figures you enter. Check them against your own costs, contracts and records before you quote or invoice.';

export function NumberField({
  label,
  unit,
  value,
  onChange,
  hint,
  optional = false,
  error,
}: {
  label: string;
  unit?: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
  optional?: boolean;
  error?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#1E1E1E]">
        {label}
        {unit ? <span className="ml-1 font-normal text-gray-500">({unit})</span> : null}
        {optional ? <span className="ml-1 font-normal text-gray-500">(optional)</span> : null}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint || error ? `${id}-hint` : undefined}
        className={`mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-[#1E1E1E] outline-none focus:border-[#FF8C32] focus:ring-2 focus:ring-[#FF8C32]/20 ${
          error ? 'border-red-400' : 'border-gray-200'
        }`}
      />
      {error ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-gray-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ChoiceGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  const name = useId();
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-[#1E1E1E]">{label}</legend>
      <div className="mt-1.5 inline-flex rounded-full border border-gray-200 bg-gray-50 p-1">
        {options.map((o) => (
          <label
            key={o.value}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              value === o.value ? 'bg-gradient-to-r from-[#FF8C32] to-[#F5B041] text-white' : 'text-gray-600'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function CalculatorShell({
  title,
  onReset,
  inputs,
  results,
}: {
  title: string;
  onReset: () => void;
  inputs: ReactNode;
  results: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-lg sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight text-[#1E1E1E] sm:text-2xl">{title}</h2>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-[#FFF5ED] px-3 py-1 text-xs font-medium text-[#C25E10]">
            Example values filled in. Replace them with your own.
          </span>
          <button
            type="button"
            onClick={onReset}
            className="text-sm font-medium text-gray-500 underline-offset-2 hover:text-[#FF8C32] hover:underline"
          >
            Reset to example
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">{inputs}</div>
        <div className="lg:col-span-2">{results}</div>
      </div>
      <p className="mt-6 border-t border-gray-100 pt-4 text-xs leading-relaxed text-gray-500">{ESTIMATE_NOTE}</p>
    </div>
  );
}

export function ResultRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-2 ${strong ? '' : 'border-b border-gray-100'}`}>
      <span className={`text-sm ${strong ? 'font-semibold text-[#1E1E1E]' : 'text-gray-600'}`}>{label}</span>
      <span className={`tabular-nums ${strong ? 'text-lg font-semibold text-[#1E1E1E]' : 'text-sm font-medium text-[#1E1E1E]'}`}>{value}</span>
    </div>
  );
}

export function ResultPanel({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#FFF5ED] to-white p-5 ring-1 ring-orange-100" aria-live="polite">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#C25E10]">Result</p>
      {children}
    </div>
  );
}

export function ErrorList({ messages }: { messages: string[] }) {
  if (messages.length === 0) return null;
  return (
    <ul className="space-y-1 text-sm text-red-600">
      {messages.map((m) => (
        <li key={m}>{m}</li>
      ))}
    </ul>
  );
}
