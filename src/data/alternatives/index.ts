import type { ListPageData } from '@/data/list-pages/types';
import { alternativesHub } from './hub';
import { cloudconAlternatives } from './cloudcon';
import { variconAlternatives } from './varicon';
import { assignarAlternatives } from './assignar';
import { docketbookAlternatives } from './docketbook';
import { recordTimeAlternatives } from './record-time';
import { kynectionAlternatives } from './kynection';
import { equiprAlternatives } from './equipr';
import { baseplanAlternatives } from './baseplan';
import { nextminuteAlternatives } from './nextminute';
import { pointOfRentalAlternatives } from './point-of-rental';
import { hirehopAlternatives } from './hirehop';
import { jobpacAlternatives } from './jobpac';
import { procoreAlternatives } from './procore';
import { simproAlternatives } from './simpro';
import { mytruckingAlternatives } from './mytrucking';
import { quarrylinkAlternatives } from './quarrylink';

export { alternativesHub };

export const alternativesPages: ListPageData[] = [
  cloudconAlternatives,
  variconAlternatives,
  assignarAlternatives,
  docketbookAlternatives,
  recordTimeAlternatives,
  kynectionAlternatives,
  equiprAlternatives,
  baseplanAlternatives,
  nextminuteAlternatives,
  pointOfRentalAlternatives,
  hirehopAlternatives,
  jobpacAlternatives,
  procoreAlternatives,
  simproAlternatives,
  mytruckingAlternatives,
  quarrylinkAlternatives,
];

export const alternativesBySlug: Record<string, ListPageData> = Object.fromEntries(
  alternativesPages.map((page) => [page.slug, page]),
);
