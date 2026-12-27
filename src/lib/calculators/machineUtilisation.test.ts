import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateMachineUtilisation, MACHINE_UTILISATION_EXAMPLE } from './machineUtilisation';

test('example values', () => {
  const r = calculateMachineUtilisation(MACHINE_UTILISATION_EXAMPLE);
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.utilisationPercent, 75);
  assert.equal(r.value.idleHours, 50);
  assert.equal(r.value.idlePercent, 25);
  assert.equal(r.value.targetPercent, 88.2);
  assert.equal(r.value.unchargedHours, 10);
  assert.equal(r.value.chargedShareOfWorkedPercent, 93.3);
  assert.equal(r.value.idleCost, 2250);
});

test('optional fields can be left blank', () => {
  const r = calculateMachineUtilisation({ hoursAvailable: 160, hoursWorked: 120 });
  assert.equal(r.ok, true);
  if (!r.ok) return;
  assert.equal(r.value.utilisationPercent, 75);
  assert.equal(r.value.targetPercent, null);
  assert.equal(r.value.unchargedHours, null);
  assert.equal(r.value.idleCost, null);
});

test('worked more than available is rejected', () => {
  const r = calculateMachineUtilisation({ hoursAvailable: 100, hoursWorked: 120 });
  assert.equal(r.ok, false);
});

test('zero available is rejected', () => {
  const r = calculateMachineUtilisation({ hoursAvailable: 0, hoursWorked: 0 });
  assert.equal(r.ok, false);
});
