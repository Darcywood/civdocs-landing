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
import { garySoftwareAlternatives } from './gary-software';
import { mcsRentalSoftwareAlternatives } from './mcs-rental-software';
import { burgyAlternatives } from './burgy';
import { stayonhireAlternatives } from './stayonhire';
import { visualDispatchAlternatives } from './visual-dispatch';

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
  garySoftwareAlternatives,
  mcsRentalSoftwareAlternatives,
  burgyAlternatives,
  stayonhireAlternatives,
  visualDispatchAlternatives,
];

export const alternativesBySlug: Record<string, ListPageData> = Object.fromEntries(
  alternativesPages.map((page) => [page.slug, page]),
);
