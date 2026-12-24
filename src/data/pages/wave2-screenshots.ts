import type { PageScreenshot } from '@/data/pages/types';

const SIZE = { width: 1440, height: 804 } as const;

export const wave2Screenshots = {
  siteDiary: {
    src: '/images/pages/wave2-site-diary.webp',
    alt: 'CivDocs Site Diary for Palm Beach Carpark Test Job on Thursday 24 December, with notes, Materials in, Subbie, Add load and Add docket, and plant and labour for the day',
    caption: 'Site Diary for a selected project, with notes, load and docket buttons, and plant and labour.',
    ...SIZE,
  },
  siteDocs: {
    src: '/images/pages/wave2-site-docs.webp',
    alt: 'CivDocs Site Docs listing jobs with Documents, Open Survey and Open Map, plus file and control point counts',
    caption: 'Site Docs for each job, with documents, survey files and control points.',
    ...SIZE,
  },
  quarryTrucks: {
    src: '/images/pages/wave2-quarry-trucks.webp',
    alt: 'CivDocs Quarry trucks screen with a price list, an open order for Turf Sand, and a form for load time, truck rego, customer and payment',
    caption: 'Quarry trucks in Site Works, with open orders and a load form for rego, customer and payment.',
    ...SIZE,
  },
  timesheets: {
    src: '/images/pages/wave2-timesheets.webp',
    alt: 'CivDocs Timesheets list showing crew members, weekly hours and the Timesheets menu with My Leave, My Shifts, Approve timesheets and Approve leave',
    caption: 'The Timesheets menu in civil contractor view, with each person\'s week of hours.',
    ...SIZE,
  },
  leave: {
    src: '/images/pages/wave2-leave.webp',
    alt: 'CivDocs Approve leave screen with submitted leave requests and reviewed annual and sick leave, each with View PDF',
    caption: 'Approve leave, with submitted requests and reviewed annual and sick leave.',
    ...SIZE,
  },
  jobs: {
    src: '/images/pages/wave2-jobs.webp',
    alt: 'CivDocs Plant Hire Jobs list showing machines, hours, revenue, Open Job and Create Invoice',
    caption: 'Plant hire jobs with hours, revenue and a Create Invoice button on each job.',
    ...SIZE,
  },
  dashboard: {
    src: '/images/pages/features-dashboard.webp',
    alt: 'CivDocs owner dashboard showing ready to claim, ready to invoice, forecast to claim and jobs over budget',
    caption: 'The CivDocs dashboard month to date, with claims, invoices and job budgets on one screen.',
    ...SIZE,
  },
  dashboardLower: {
    src: '/images/pages/features-dashboard-lower.webp',
    alt: 'CivDocs dashboard budget overspend panel with per job bars, plus fleet and crew utilisation, services due and open faults',
    caption: 'Budget overspend by job, with fleet and crew utilisation, services due and open faults.',
    ...SIZE,
  },
  payroll: {
    src: '/images/pages/features-payroll.webp',
    alt: 'CivDocs weekly timesheet showing total hours, hours by project and scope, day by day entries and Sync to Xero',
    caption: 'A weekly CivDocs timesheet with hours by project and scope.',
    ...SIZE,
  },
  invoicing: {
    src: '/images/pages/features-invoicing.webp',
    alt: 'CivDocs Ready to invoice panel listing jobs with earned, invoiced and owed amounts',
    caption: 'Ready to invoice on the CivDocs dashboard, with each job\'s earned and owed amounts.',
    ...SIZE,
  },
  invoicingBuilder: {
    src: '/images/pages/features-invoicing-builder.webp',
    alt: 'CivDocs Create Invoice screen with master docket line items, day totals and additional fees and charges',
    caption: 'Create Invoice, with docket line items and fees and charges ready to add.',
    ...SIZE,
  },
  plant: {
    src: '/images/pages/features-plant-and-equipment.webp',
    alt: 'CivDocs Plant screen with Machines, Combos, Trucks, Light Vehicles, Attachments, Float Fees and Site Equipment tabs',
    caption: 'Plant and equipment, including the Trucks tab for saved trucks.',
    ...SIZE,
  },
  plantDetail: {
    src: '/images/pages/features-plant-and-equipment-detail.webp',
    alt: 'CivDocs machine detail for GRD-019 showing hours, next service due, fuel levy method and hourly and daily rates',
    caption: 'A machine record with hours, service due, fuel levy method and rates.',
    ...SIZE,
  },
  logbook: {
    src: '/images/pages/features-logbook.webp',
    alt: 'CivDocs logbook screen showing a completed prestart, hours logged, a UTS attachment and master docket actions',
    caption: 'The CivDocs logbook with prestart, hours and attachments for the day.',
    ...SIZE,
  },
  dayDockets: {
    src: '/images/pages/features-logbook-day-dockets.webp',
    alt: 'CivDocs Day Dockets list showing signed dockets, machine and labour lines, and logged hours with no docket',
    caption: 'Day dockets for a job, with machine and labour lines and revenue on each docket.',
    ...SIZE,
  },
  dayDocketDetail: {
    src: '/images/pages/features-logbook-day-dockets-detail.webp',
    alt: 'CivDocs master day docket for Sunday 22 November 2026 showing machines, labour, attachments, a signed status and View PDF',
    caption: 'A signed master day docket with machines, labour, attachments and View PDF.',
    ...SIZE,
  },
  prestarts: {
    src: '/images/pages/features-prestarts.webp',
    alt: 'CivDocs Forms screen listing completed prestarts for machines and a truck, with View pre-start and Share pre-start',
    caption: 'Completed prestarts listed under Forms, ready to view or share.',
    ...SIZE,
  },
  integrations: {
    src: '/images/pages/integrations.webp',
    alt: 'CivDocs Integrations screen showing Xero connected, with Connection, Account Mappings, Payroll and Sync History',
    caption: 'Integrations with Xero connected, including payroll and invoice sync options.',
    ...SIZE,
  },
  integrationsXero: {
    src: '/images/pages/integrations-xero.webp',
    alt: 'CivDocs Xero Account Mappings screen mapping labour, machine hire, attachments, allowances and progress claims to Xero accounts',
    caption: 'Xero account mappings for CivDocs cost categories.',
    ...SIZE,
  },
} as const satisfies Record<string, PageScreenshot>;
