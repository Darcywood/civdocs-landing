import type { MetadataRoute } from 'next';
import { getAllSlugs } from '@/lib/blog';
import { comparisons } from '@/data/comparisons/index';

const SITE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://www.civdocs.com.au';

/** Public marketing routes we want discoverable in search (no auth, tokens, redirects, or tool wizard steps). */
const CONTENT_PAGE_PATHS = new Set([
  '/features/logbook',
  '/features/logbook/day-dockets',
  '/features/invoicing',
  '/features/prestarts',
  '/features/plant-and-equipment',
  '/features/payroll',
  '/features/dashboard',
  '/integrations',
  '/integrations/xero',
  '/plant-hire/wet-hire-dockets',
  '/plant-hire/end-of-month-invoicing',
  '/features/logbook/supervisor-sign-off',
  '/features/logbook/master-day-dockets',
  '/features/jobs',
  '/features/clients',
  '/features/invoicing/dockets-attached',
  '/integrations/xero/payroll',
  '/integrations/xero/invoicing',
  '/integrations/myob',
  '/integrations/quickbooks',
  '/civil-contractors/job-cost-tracking',
  '/civil-contractors/timesheets',
  '/features/site-diary',
  '/features/truck-tracking',
  '/features/site-docs',
  '/features/site-docs/csv-to-kml-survey-files',
  '/features/timesheets-and-leave',
  '/industries/quarries',
  '/industries/quarries/quarry-dockets',
  '/industries/quarries/monthly-invoicing',
  '/features/quarry',
  '/features/prestarts/fault-reporting',
  '/features/prestarts/custom-prestarts-by-machine-type',
  '/features/forms-and-safety',
  '/features/forms-and-safety/swms',
  '/features/plant-and-equipment/machine-profitability',
  '/features/plant-and-equipment/service-reminders',
  '/features/plant-and-equipment/attachments',
  '/features/plant-and-equipment/float-fees',
  '/features/dashboard/ready-to-claim-and-invoice',
  '/features/scheduling',
  '/industries/earthmoving',
  '/industries/earthmoving/truck-loads',
  '/industries/earthmoving/machine-hours',
  '/industries/earthmoving/site-diary',
  '/plant-hire/dry-hire',
  '/plant-hire/client-rates',
  '/plant-hire/machine-profit',
  '/civil-contractors/project-budgets',
  '/civil-contractors/hourly-work-invoicing',
  '/industries/quarries/per-client-pricing',
  '/features/logbook/overtime-and-rate-types',
  '/features/logbook/admin-logbook-overview',
  '/features/jobs/materials-and-charges',
  '/features/clients/per-client-rates-and-fuel-levy',
  '/features/invoicing/no-double-billing',
  '/features/invoicing/civil-projects',
  '/features/prestarts/machine-hours-check',
  '/features/forms-and-safety/qr-code-swms-sign-on',
  '/features/forms-and-safety/custom-form-builder',
  '/features/forms-and-safety/machine-documents',
]);

const STATIC_PATHS: { path: string; priority?: number; freq?: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
  { path: '/', priority: 1.0, freq: 'weekly' },
  { path: '/civil-contractors', priority: 0.95 },
  { path: '/plant-hire', priority: 0.95 },
  { path: '/features/logbook' },
  { path: '/features/logbook/day-dockets' },
  { path: '/features/invoicing' },
  { path: '/features/prestarts' },
  { path: '/features/plant-and-equipment' },
  { path: '/features/payroll' },
  { path: '/features/dashboard' },
  { path: '/integrations' },
  { path: '/integrations/xero' },
  { path: '/plant-hire/wet-hire-dockets' },
  { path: '/plant-hire/end-of-month-invoicing' },
  { path: '/features/logbook/supervisor-sign-off' },
  { path: '/features/logbook/master-day-dockets' },
  { path: '/features/jobs' },
  { path: '/features/clients' },
  { path: '/features/invoicing/dockets-attached' },
  { path: '/integrations/xero/payroll' },
  { path: '/integrations/xero/invoicing' },
  { path: '/integrations/myob' },
  { path: '/integrations/quickbooks' },
  { path: '/civil-contractors/job-cost-tracking' },
  { path: '/civil-contractors/timesheets' },
  { path: '/features/site-diary' },
  { path: '/features/truck-tracking' },
  { path: '/features/site-docs' },
  { path: '/features/site-docs/csv-to-kml-survey-files' },
  { path: '/features/timesheets-and-leave' },
  { path: '/industries/quarries' },
  { path: '/industries/quarries/quarry-dockets' },
  { path: '/industries/quarries/monthly-invoicing' },
  { path: '/features/quarry' },
  { path: '/features/prestarts/fault-reporting' },
  { path: '/features/prestarts/custom-prestarts-by-machine-type' },
  { path: '/features/forms-and-safety' },
  { path: '/features/forms-and-safety/swms' },
  { path: '/features/plant-and-equipment/machine-profitability' },
  { path: '/features/plant-and-equipment/service-reminders' },
  { path: '/features/plant-and-equipment/attachments' },
  { path: '/features/plant-and-equipment/float-fees' },
  { path: '/features/dashboard/ready-to-claim-and-invoice' },
  { path: '/features/scheduling' },
  { path: '/industries/earthmoving' },
  { path: '/industries/earthmoving/truck-loads' },
  { path: '/industries/earthmoving/machine-hours' },
  { path: '/industries/earthmoving/site-diary' },
  { path: '/plant-hire/dry-hire' },
  { path: '/plant-hire/client-rates' },
  { path: '/plant-hire/machine-profit' },
  { path: '/civil-contractors/project-budgets' },
  { path: '/civil-contractors/hourly-work-invoicing' },
  { path: '/industries/quarries/per-client-pricing' },
  { path: '/features/logbook/overtime-and-rate-types' },
  { path: '/features/logbook/admin-logbook-overview' },
  { path: '/features/jobs/materials-and-charges' },
  { path: '/features/clients/per-client-rates-and-fuel-levy' },
  { path: '/features/invoicing/no-double-billing' },
  { path: '/features/invoicing/civil-projects' },
  { path: '/features/prestarts/machine-hours-check' },
  { path: '/features/forms-and-safety/qr-code-swms-sign-on' },
  { path: '/features/forms-and-safety/custom-form-builder' },
  { path: '/features/forms-and-safety/machine-documents' },
  { path: '/pricing', priority: 0.9 },
  { path: '/start-trial', priority: 0.9 },
  { path: '/signup', priority: 0.9 },
  { path: '/book', priority: 0.85 },
  { path: '/get-a-callback', priority: 0.8 },
  { path: '/about', priority: 0.8 },
  { path: '/darcy-wood', priority: 0.8 },
  { path: '/crank-ai', priority: 0.85 },
  { path: '/crank-ai-cheat-sheet', priority: 0.75 },
  { path: '/free-tools', priority: 0.6 },
  { path: '/free-tools/csv-to-kml', priority: 0.75 },
  { path: '/free-tools/risk-assessment', priority: 0.95, freq: 'weekly' },
  { path: '/guides', priority: 0.75 },
  { path: '/guides/civil-contractor', priority: 0.7 },
  { path: '/guides/plant-hire', priority: 0.7 },
  { path: '/guides/view-switching', priority: 0.65 },
  { path: '/affiliate-partners', priority: 0.7 },
  { path: '/capability-statement', priority: 0.85 },
  { path: '/video-tutorials', priority: 0.7 },
  { path: '/support', priority: 0.7 },
  { path: '/blog', priority: 0.85, freq: 'weekly' },
  { path: '/privacy', priority: 0.5 },
  { path: '/terms', priority: 0.5 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map(({ path, priority = 0.8, freq = 'monthly' }) => {
    const url = `${SITE}${path === '/' ? '' : path}`;
    if (CONTENT_PAGE_PATHS.has(path)) {
      return {
        url,
        lastModified: new Date('2026-12-24'),
      };
    }
    return {
      url,
      lastModified: now,
      changeFrequency: freq,
      priority,
    };
  });

  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getAllSlugs();
    blogEntries = slugs.map((slug) => ({
      url: `${SITE}/blog/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    }));
  } catch {
    // If blog dir is missing in an edge environment, still serve static URLs
  }

  const compareEntries: MetadataRoute.Sitemap = [
    {
      url: `${SITE}/compare`,
      lastModified: new Date('2026-12-24'),
    },
    ...comparisons.map((c) => ({
      url: `${SITE}/compare/${c.slug}`,
      lastModified: new Date(c.dateModified),
    })),
  ];

  return [...staticEntries, ...compareEntries, ...blogEntries];
}
