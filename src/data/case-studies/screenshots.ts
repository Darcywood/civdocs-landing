import type { CaseStudyImage } from '@/data/case-studies/types';

const SIZE = { width: 1440, height: 804 } as const;

export const caseStudyScreenshots = {
  truckTracking: {
    src: '/images/pages/wave2-site-diary.webp',
    alt: 'CivDocs truck tracking screen showing loads logged against each truck',
    caption: 'CivDocs screen: Site Diary with Add load for truck tracking.',
    kind: 'screenshot',
    ...SIZE,
  },
  invoicing: {
    src: '/images/pages/features-invoicing-builder.webp',
    alt: 'CivDocs invoicing screen pulling logged items into an invoice',
    caption: 'CivDocs screen: Create Invoice, with logged dockets pulled in.',
    kind: 'screenshot',
    ...SIZE,
  },
  prestarts: {
    src: '/images/pages/features-prestarts.webp',
    alt: 'CivDocs prestart checklist on a phone',
    caption: 'CivDocs screen: completed prestarts listed under Forms.',
    kind: 'screenshot',
    ...SIZE,
  },
  payroll: {
    src: '/images/pages/features-payroll.webp',
    alt: 'CivDocs payroll screen showing signed-off hours ready for payroll',
    caption: 'CivDocs screen: signed-off hours ready for payroll.',
    kind: 'screenshot',
    ...SIZE,
  },
  xero: {
    src: '/images/pages/integrations-xero.webp',
    alt: 'CivDocs Xero connection screen',
    caption: 'CivDocs screen: Xero connection and account mappings.',
    kind: 'screenshot',
    ...SIZE,
  },
  jobs: {
    src: '/images/pages/wave2-jobs.webp',
    alt: 'CivDocs jobs screen showing hours and revenue logged on each job',
    caption: 'CivDocs screen: plant hire jobs with hours and revenue.',
    kind: 'screenshot',
    ...SIZE,
  },
  dashboard: {
    src: '/images/pages/features-dashboard.webp',
    alt: 'CivDocs dashboard showing jobs, costs and machines',
    caption: 'CivDocs screen: dashboard with jobs, claims and invoices.',
    kind: 'screenshot',
    ...SIZE,
  },
  floatFees: {
    src: '/images/pages/wave2-float-fees.webp',
    alt: 'CivDocs float fees screen',
    caption: 'CivDocs screen: float fees set up with rates.',
    kind: 'screenshot',
    ...SIZE,
  },
  attachments: {
    src: '/images/pages/wave2-attachments.webp',
    alt: 'CivDocs attachments screen showing attachment rates',
    caption: 'CivDocs screen: attachments with daily or hourly rates.',
    kind: 'screenshot',
    ...SIZE,
  },
  machineProfitability: {
    src: '/images/pages/wave2-machine-profitability.webp',
    alt: 'CivDocs Earnings and upkeep screen showing what a machine earned and cost',
    caption: 'CivDocs screen: Earnings and upkeep for a machine.',
    kind: 'screenshot',
    ...SIZE,
  },
} as const satisfies Record<string, CaseStudyImage>;
