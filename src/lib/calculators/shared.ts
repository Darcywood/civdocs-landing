/** Shared helpers for the CivDocs free calculators. */

export interface CalcError {
  field: string;
  message: string;
}

export type CalcResult<T> = { ok: true; value: T } | { ok: false; errors: CalcError[] };

/** Rounds to a fixed number of decimals without floating point drift on common cases. */
export function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

/** Parses a text input. Empty or invalid text returns null so the form can show a message. */
export function parseInput(text: string): number | null {
  const cleaned = text.replace(/[$,\s]/g, '');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return null;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

export function formatAud(value: number): string {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value);
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat('en-AU', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(value);
}
