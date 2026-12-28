import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateMachineProfitability, MACHINE_PROFITABILITY_EXAMPLE } from './machineProfitability';

test('example values', () => {
  const r = calculateMachineProfitability(MACHINE_PROFITABILITY_EXAMPLE);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.hireRevenue, 23100);
  assert.equal(r.value.revenue, 24300);
  assert.equal(r.value.fuelLitres, 2700);
  assert.equal(r.value.fuelCost, 4995);
  assert.equal(r.value.totalCosts, 13295);
  assert.equal(r.value.profit, 11005);
  assert.equal(r.value.marginPercent, 45.3);
  assert.equal(r.value.profitPerChargedHour, 78.61);
  assert.equal(r.value.breakEvenHourlyRate, 86.39);
});

test('hours run defaults to charged hours and optional costs default to zero', () => {
  const r = calculateMachineProfitability({ chargedHours: 100, hourlyRate: 150, fuelBurnPerHour: 10, fuelPrice: 2 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.hoursRun, 100);
  assert.equal(r.value.fuelLitres, 1000);
  assert.equal(r.value.fuelCost, 2000);
  assert.equal(r.value.revenue, 15000);
  assert.equal(r.value.profit, 13000);
});

test('a loss is shown as a negative profit', () => {
  const r = calculateMachineProfitability({ chargedHours: 20, hourlyRate: 100, repaymentsOrHireIn: 5000 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.profit, -3000);
  assert.equal(r.value.marginPercent, -150);
});

test('zero charged hours leaves per hour figures blank', () => {
  const r = calculateMachineProfitability({ chargedHours: 0, hourlyRate: 100, hoursRun: 10, fuelBurnPerHour: 5, fuelPrice: 2 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.fuelCost, 100);
  assert.equal(r.value.profitPerChargedHour, null);
  assert.equal(r.value.breakEvenHourlyRate, null);
  assert.equal(r.value.marginPercent, null);
});

test('negative inputs are rejected', () => {
  assert.equal(calculateMachineProfitability({ chargedHours: -1, hourlyRate: 100 }).ok, false);
  assert.equal(calculateMachineProfitability({ chargedHours: 10, hourlyRate: -5 }).ok, false);
  assert.equal(calculateMachineProfitability({ chargedHours: 10, hourlyRate: 100, fuelPrice: -1 }).ok, false);
});

test('missing required inputs are rejected', () => {
  assert.equal(calculateMachineProfitability({ chargedHours: Number.NaN, hourlyRate: 100 }).ok, false);
});
