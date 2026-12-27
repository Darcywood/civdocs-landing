import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateFuelUseAndLevy, FUEL_USE_AND_LEVY_EXAMPLE } from './fuelUseAndLevy';

test('example values, percentage levy', () => {
  const r = calculateFuelUseAndLevy(FUEL_USE_AND_LEVY_EXAMPLE);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.litres, 1000);
  assert.equal(r.value.fuelCost, 1900);
  assert.equal(r.value.fuelLevy, 1600);
  assert.equal(r.value.levyPerHour, 16);
  assert.equal(r.value.fuelCostPerHour, 19);
  assert.equal(r.value.chargesWithLevy, 17600);
  assert.equal(r.value.chargesWithLevyLessFuel, 15700);
});

test('budgeted rate levy is the variance on litres used', () => {
  const r = calculateFuelUseAndLevy({ ...FUEL_USE_AND_LEVY_EXAMPLE, levyMethod: 'budgeted' });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.litres, 1000);
  assert.equal(r.value.fuelLevy, 300);
  assert.equal(r.value.levyPerHour, 3);
});

test('budgeted rate above the fuel price gives a negative levy', () => {
  const r = calculateFuelUseAndLevy({ fuelBurnPerHour: 10, hours: 50, fuelPrice: 1.5, levyMethod: 'budgeted', budgetedFuelRate: 1.8 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.litres, 500);
  assert.equal(r.value.fuelLevy, -150);
});

test('levy is blank when its inputs are missing', () => {
  const r = calculateFuelUseAndLevy({ fuelBurnPerHour: 12, hours: 8, fuelPrice: 2 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.litres, 96);
  assert.equal(r.value.fuelCost, 192);
  assert.equal(r.value.fuelLevy, null);
  assert.equal(r.value.chargesWithLevy, null);
});

test('zero hours leaves levy per hour blank', () => {
  const r = calculateFuelUseAndLevy({ fuelBurnPerHour: 12, hours: 0, fuelPrice: 2, machineCharges: 1000, levyPercent: 10 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.fuelLevy, 100);
  assert.equal(r.value.levyPerHour, null);
});

test('negative inputs are rejected', () => {
  assert.equal(calculateFuelUseAndLevy({ fuelBurnPerHour: -1, hours: 10, fuelPrice: 2 }).ok, false);
  assert.equal(calculateFuelUseAndLevy({ fuelBurnPerHour: 1, hours: -10, fuelPrice: 2 }).ok, false);
  assert.equal(calculateFuelUseAndLevy({ fuelBurnPerHour: 1, hours: 10, fuelPrice: -2 }).ok, false);
  assert.equal(calculateFuelUseAndLevy({ fuelBurnPerHour: 1, hours: 10, fuelPrice: 2, machineCharges: 100, levyPercent: -3 }).ok, false);
});
