import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculatePlantHireRate, PLANT_HIRE_RATE_EXAMPLE } from './plantHireRate';

function value(input = PLANT_HIRE_RATE_EXAMPLE) {
  const r = calculatePlantHireRate(input);
  assert.equal(r.ok, true, JSON.stringify(r));
  if (!r.ok) throw new Error('unreachable');
  return r.value;
}

test('wet hire example breakdown', () => {
  const v = value();
  // lifetime hours = 8 x 1200 = 9600; depreciation = 280000 / 9600 = 29.1667
  assert.equal(v.depreciationPerHour, 29.17);
  // average value 260000 x 7% = 18200 / 1200 = 15.1667
  assert.equal(v.financePerHour, 15.17);
  assert.equal(v.insuranceAndRegoPerHour, 5);
  assert.equal(v.fuelPerHour, 34.2);
  assert.equal(v.operatorPerHour, 60);
  assert.equal(v.costPerHour, 166.53);
  assert.equal(v.costWithOverheadPerHour, 183.19);
  assert.equal(v.hourlyRate, 219.82);
  assert.equal(v.dailyRate, 1758.59);
});

test('dry hire leaves out the operator', () => {
  const v = value({ ...PLANT_HIRE_RATE_EXAMPLE, hireType: 'dry' });
  assert.equal(v.operatorPerHour, 0);
  assert.equal(v.costPerHour, 106.53);
});

test('margin method gives the target margin on the selling rate', () => {
  const v = value({ ...PLANT_HIRE_RATE_EXAMPLE, pricingMethod: 'margin', marginPercent: 25 });
  assert.ok(Math.abs(v.hourlyRate - v.costWithOverheadPerHour / 0.75) < 0.02);
  assert.ok(Math.abs((v.hourlyRate - v.costWithOverheadPerHour) / v.hourlyRate - 0.25) < 0.001);
});

test('rejects bad inputs', () => {
  const r = calculatePlantHireRate({ ...PLANT_HIRE_RATE_EXAMPLE, chargeableHoursPerYear: 0, residualValue: 500000 });
  assert.equal(r.ok, false);
  if (r.ok) throw new Error('unreachable');
  const fields = r.errors.map((e) => e.field);
  assert.ok(fields.includes('chargeableHoursPerYear'));
  assert.ok(fields.includes('residualValue'));
});

test('margin of 100 percent or more is rejected', () => {
  const r = calculatePlantHireRate({ ...PLANT_HIRE_RATE_EXAMPLE, pricingMethod: 'margin', marginPercent: 100 });
  assert.equal(r.ok, false);
});
