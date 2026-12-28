import type { ListPageData } from '@/data/list-pages/types';
import { plantHireSoftwareAustralia } from './plant-hire-software-australia';
import { plantHireDocketAppAustralia } from './plant-hire-docket-app-australia';
import { wetHireSoftwareAustralia } from './wet-hire-software-australia';
import { dryHireSoftwareAustralia } from './dry-hire-software-australia';
import { plantHireInvoicingSoftwareAustralia } from './plant-hire-invoicing-software-australia';

export const bestPages: ListPageData[] = [
  plantHireSoftwareAustralia,
  plantHireDocketAppAustralia,
  wetHireSoftwareAustralia,
  dryHireSoftwareAustralia,
  plantHireInvoicingSoftwareAustralia,
];

export const bestBySlug: Record<string, ListPageData> = Object.fromEntries(
  bestPages.map((page) => [page.slug, page]),
);
