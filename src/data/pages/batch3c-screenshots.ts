import type { PageScreenshot } from '@/data/pages/types';

const SIZE = { width: 1440, height: 804 } as const;

export const batch3cScreenshots = {
  plant: {
    src: '/images/pages/features-plant-and-equipment.webp',
    alt: 'CivDocs Plant Machines tab with Combos (2), Trucks, Light Vehicles, Attachments, Float Fees and Site Equipment tabs along the top',
    caption: 'Plant with the Combos tab next to Machines, Trucks and Site Equipment.',
    ...SIZE,
  },
  prestartDetail: {
    src: '/images/pages/features-prestarts-detail.webp',
    alt: 'CivDocs completed prestart checklist for Hire 140M showing inspection items marked OK, with Download and Share',
    caption: 'A completed machine prestart checklist, with each inspection item marked OK.',
    ...SIZE,
  },
  siteDiary: {
    src: '/images/pages/wave2-site-diary.webp',
    alt: 'CivDocs Site Diary for Palm Beach Carpark Test Job with Add docket under Deliveries and hire, plus Site equipment and Quarry trucks tabs',
    caption: 'Site Diary for a selected project, with Add docket under Deliveries and hire.',
    ...SIZE,
  },
  quarryTrucks: {
    src: '/images/pages/wave2-quarry-trucks.webp',
    alt: 'CivDocs Quarry trucks screen with an open Turf Sand order showing 28.65 t left, Add truck, and a load form for time, rego, customer and payment',
    caption: 'Quarry trucks with an open order quantity remaining, Add truck and a load form.',
    ...SIZE,
  },
  siteDocs: {
    src: '/images/pages/wave2-site-docs.webp',
    alt: 'CivDocs Site Docs listing jobs with Documents, Open Survey and Open Map, plus file and control point counts',
    caption: 'Site Docs for each job, with documents, survey files and control points.',
    ...SIZE,
  },
  plantDetail: {
    src: '/images/pages/features-plant-and-equipment-detail.webp',
    alt: 'CivDocs machine GRD-019 showing current hours, next service due at 2,000 hrs and a Service overdue alert',
    caption: 'A machine record with hours, next service due and a service overdue alert.',
    ...SIZE,
  },
  invoicingBuilder: {
    src: '/images/pages/features-invoicing-builder.webp',
    alt: 'CivDocs Create Invoice screen with master docket line items, day totals, week total and Add Line Item',
    caption: 'Create Invoice, with docket line items filled in and ready to add.',
    ...SIZE,
  },
  integrationsXero: {
    src: '/images/pages/integrations-xero.webp',
    alt: 'CivDocs Integrations screen with Xero connected and Account Mappings for labour, machine hire, attachments and progress claims',
    caption: 'Xero connected, with account mappings for CivDocs cost categories.',
    ...SIZE,
  },
} as const satisfies Record<string, PageScreenshot>;
