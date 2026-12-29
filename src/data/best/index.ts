import type { ListPageData } from '@/data/list-pages/types';
import { plantHireSoftwareAustralia } from './plant-hire-software-australia';
import { plantHireDocketAppAustralia } from './plant-hire-docket-app-australia';
import { wetHireSoftwareAustralia } from './wet-hire-software-australia';
import { dryHireSoftwareAustralia } from './dry-hire-software-australia';
import { plantHireInvoicingSoftwareAustralia } from './plant-hire-invoicing-software-australia';
import { civilCostTrackingSoftwareAustralia } from './civil-cost-tracking-software-australia';
import { civilJobCostingSoftwareAustralia } from './civil-job-costing-software-australia';
import { constructionBudgetTrackingSoftwareCivilContractors } from './construction-budget-tracking-software-civil-contractors';
import { operatedPlantHireSoftwareAustralia } from './operated-plant-hire-software-australia';
import { craneHireSoftwareAustralia } from './crane-hire-software-australia';

export const bestPages: ListPageData[] = [
  plantHireSoftwareAustralia,
  plantHireDocketAppAustralia,
  wetHireSoftwareAustralia,
  dryHireSoftwareAustralia,
  plantHireInvoicingSoftwareAustralia,
  civilCostTrackingSoftwareAustralia,
  civilJobCostingSoftwareAustralia,
  constructionBudgetTrackingSoftwareCivilContractors,
  operatedPlantHireSoftwareAustralia,
  craneHireSoftwareAustralia,
];

export const bestBySlug: Record<string, ListPageData> = Object.fromEntries(
  bestPages.map((page) => [page.slug, page]),
);
