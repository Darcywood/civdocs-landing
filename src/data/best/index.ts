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
import { earthmovingSoftwareAustralia } from './earthmoving-software-australia';
import { plantPrestartAppAustralia } from './plant-prestart-app-australia';
import { civilConstructionTimesheetAppAustralia } from './civil-construction-timesheet-app-australia';
import { truckingHaulageDocketSoftwareAustralia } from './trucking-haulage-docket-software-australia';
import { quarryDocketAndInvoicingSoftwareAustralia } from './quarry-docket-and-invoicing-software-australia';
import { fleetMaintenanceSoftwareCivilPlantAustralia } from './fleet-maintenance-software-civil-plant-australia';
import { civilSafetyFormsAndSwmsAppAustralia } from './civil-safety-forms-and-swms-app-australia';
import { civilInvoicingSoftwareAustralia } from './civil-invoicing-software-australia';
import { constructionInvoicingSoftwareAustralia } from './construction-invoicing-software-australia';
import { hourlyPlantHireInvoicingSoftware } from './hourly-plant-hire-invoicing-software';
import { docketToInvoiceSoftwareAustralia } from './docket-to-invoice-software-australia';
import { plantMaintenanceAndServiceHistorySoftwareAustralia } from './plant-maintenance-and-service-history-software-australia';
import { digitalPrestartChecklistAppAustralia } from './digital-prestart-checklist-app-australia';
import { constructionSchedulingSoftwareAustralia } from './construction-scheduling-software-australia';
import { constructionPayrollSoftwareAustralia } from './construction-payroll-software-australia';
import { constructionManagementDashboardAustralia } from './construction-management-dashboard-australia';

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
  earthmovingSoftwareAustralia,
  plantPrestartAppAustralia,
  civilConstructionTimesheetAppAustralia,
  truckingHaulageDocketSoftwareAustralia,
  quarryDocketAndInvoicingSoftwareAustralia,
  fleetMaintenanceSoftwareCivilPlantAustralia,
  civilSafetyFormsAndSwmsAppAustralia,
  civilInvoicingSoftwareAustralia,
  constructionInvoicingSoftwareAustralia,
  hourlyPlantHireInvoicingSoftware,
  docketToInvoiceSoftwareAustralia,
  plantMaintenanceAndServiceHistorySoftwareAustralia,
  digitalPrestartChecklistAppAustralia,
  constructionSchedulingSoftwareAustralia,
  constructionPayrollSoftwareAustralia,
  constructionManagementDashboardAustralia,
];

export const bestBySlug: Record<string, ListPageData> = Object.fromEntries(
  bestPages.map((page) => [page.slug, page]),
);
