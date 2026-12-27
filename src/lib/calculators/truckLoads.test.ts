import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTruckLoads, TRUCK_LOADS_EXAMPLE } from './truckLoads';

test('example is limited by volume', () => {
  const r = calculateTruckLoads(TRUCK_LOADS_EXAMPLE);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.looseCubicMetres, 1250);
  assert.equal(r.value.tonnes, 1800);
  assert.equal(r.value.loadsByVolume, 104.17);
  assert.equal(r.value.loadsByWeight, 90);
  assert.equal(r.value.loadsNeeded, 105);
  assert.equal(r.value.limitedBy, 'volume');
});

test('heavy material is limited by weight', () => {
  const r = calculateTruckLoads({ ...TRUCK_LOADS_EXAMPLE, bankDensityTonnesPerM3: 2.6 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  // 2600 t / 20 t = 130 loads
  assert.equal(r.value.loadsNeeded, 130);
  assert.equal(r.value.limitedBy, 'weight');
});

test('volume only when weight fields are blank', () => {
  const r = calculateTruckLoads({ bankCubicMetres: 96, bulkingPercent: 25, truckVolumeM3: 12 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.looseCubicMetres, 120);
  assert.equal(r.value.loadsNeeded, 10);
  assert.equal(r.value.tonnes, null);
});

test('density without payload is rejected', () => {
  const r = calculateTruckLoads({ ...TRUCK_LOADS_EXAMPLE, truckPayloadTonnes: null });
  assert.equal(r.ok, false);
});

test('zero truck volume is rejected', () => {
  const r = calculateTruckLoads({ ...TRUCK_LOADS_EXAMPLE, truckVolumeM3: 0 });
  assert.equal(r.ok, false);
});
