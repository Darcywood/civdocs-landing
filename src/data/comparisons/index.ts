// MAINTENANCE: Update this index when adding new comparison pages.
// Review all comparison data quarterly. Competitor pricing, features, and CivDocs claims drift.
import type { ComparisonData } from './types';
import procore from './procore';
import simpro from './simpro';
import varicon from './varicon';
import assignar from './assignar';
import hammertech from './hammertech';
import recordTime from './record-time';
import cloudcon from './cloudcon';
import docketbook from './docketbook';
import kynection from './kynection';
import neoIntelligence from './neo-intelligence';
import prestartr from './prestartr';
import equipr from './equipr';
import civilpro from './civilpro';
import workbench from './workbench';
import plantAssessor from './plant-assessor';
import safetyculture from './safetyculture';
import baseplan from './baseplan';
import quarrylink from './quarrylink';
import mytrucking from './mytrucking';
import garySoftware from './gary-software';
import mcsRentalSoftware from './mcs-rental-software';
import burgy from './burgy';
import stayonhire from './stayonhire';
import visualDispatch from './visual-dispatch';
import nextminute from './nextminute';
import pointOfRental from './point-of-rental';
import hirehop from './hirehop';
import jobpac from './jobpac';
import fleetio from './fleetio';
import maintainx from './maintainx';
import servicesheet from './servicesheet';

// CivDocs presented first in the hub; ordered by differentiation clarity / search volume
export const comparisons: ComparisonData[] = [
  procore,
  simpro,
  varicon,
  assignar,
  hammertech,
  recordTime,
  cloudcon,
  docketbook,
  kynection,
  neoIntelligence,
  prestartr,
  equipr,
  civilpro,
  workbench,
  plantAssessor,
  safetyculture,
  baseplan,
  quarrylink,
  mytrucking,
  garySoftware,
  mcsRentalSoftware,
  burgy,
  stayonhire,
  visualDispatch,
  nextminute,
  pointOfRental,
  hirehop,
  jobpac,
  fleetio,
  maintainx,
  servicesheet,
];

export const comparisonsBySlug: Record<string, ComparisonData> = Object.fromEntries(
  comparisons.map((c) => [c.slug, c])
);

export {
  procore,
  simpro,
  varicon,
  assignar,
  hammertech,
  recordTime,
  cloudcon,
  docketbook,
  kynection,
  neoIntelligence,
  prestartr,
  equipr,
  civilpro,
  workbench,
  plantAssessor,
  safetyculture,
  baseplan,
  quarrylink,
  mytrucking,
  garySoftware,
  mcsRentalSoftware,
  burgy,
  stayonhire,
  visualDispatch,
  nextminute,
  pointOfRental,
  hirehop,
  jobpac,
  fleetio,
  maintainx,
  servicesheet,
};
export type { ComparisonData };
