import type { ContentPageData } from '@/data/pages/types';
import { wave2Screenshots } from '@/data/pages/wave2-screenshots';

export const industriesQuarriesMonthlyInvoicing: ContentPageData = {
  slug: 'monthly-invoicing',
  route: '/industries/quarries/monthly-invoicing',
  title: 'Quarry Invoicing Software: Monthly Invoices by Client | CivDocs',
  description:
    'CivDocs quarry invoicing lets admins see what each client ordered for the month and invoice them from their loads in one click, straight into MYOB, Xero or QuickBooks.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Industries' },
    { name: 'Quarries', href: '/industries/quarries' },
    { name: 'Monthly invoicing' },
  ],
  h1: 'Quarry invoicing software for monthly invoices by client',
  topAnswer:
    "CivDocs quarry invoicing lets quarry admins invoice each client at month end from the loads put in. Admins see, by client, who's been ordering what for the month, and each client can have their own price per material and fuel levy rate. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks.",
  audience: 'For quarry admins and office staff who invoice clients at the end of each month.',
  proof: {
    text: '"End of month invoicing takes 20 minutes, not half a day."',
    attribution: 'Harry, HLM Earthworks',
  },
  screenshot: {
    src: '/images/device/d-quarry-monthly-invoicing.webp',
    alt: 'CivDocs quarry monthly invoicing showing each client\'s dockets, tonnes and totals',
    caption: 'CivDocs quarry monthly invoicing showing each client\'s dockets, tonnes and totals',
    width: 1600,
    height: 1064,
    device: 'desktop',
  },
  sections: [
    {
      id: 'hours-in-a-spreadsheet-at-the-end-of-the-month',
      h2: 'Hours in a spreadsheet at the end of the month',
      body: "It took hours and hours in a spreadsheet to work out which invoice to send to which client, because there was no accounting integration. Now you click a button and the invoice goes straight into MYOB, Xero or QuickBooks, ready to send. Darcy's estimate is that about a 10 hour invoicing job turned into 30 seconds.",
    },
    {
      id: 'setting-up-the-quarry-page',
      h2: 'Setting up the quarry page',
      body: 'The quarry page is for admins. Admins set up all the materials listed in that quarry. Each client can have their own price per material and their own fuel levy rate. The quarry module is turned on with the quarry toggle in Settings > Organisations.',
      screenshot: wave2Screenshots.quarryTrucks,
    },
    {
      id: 'from-quarry-dockets-to-charges',
      h2: 'From quarry dockets to charges',
      body: 'Quarry operators make up the [quarry dockets](/industries/quarries/quarry-dockets) in the truck tracking section of Site Diary. Once a docket is sent, the customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice.',
    },
    {
      id: 'invoicing-each-client-for-the-month',
      h2: 'Invoicing each client for the month',
      body: "1. Admins see, by client, who's been ordering what for the month.\n2. When they're done for the month, they invoice the client from all the loads that have been put in.\n3. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client.\n4. Fuel levies and other charges can be added.\n\nInvoice numbering for Xero, QuickBooks and MYOB can be changed to your own prefix and starting number in Settings > Organisations. For how invoices work across CivDocs, see [construction invoicing](/features/invoicing) and the [Xero integration](/integrations/xero).",
    },
    {
      id: 'monthly-quarry-invoicing-at-a-glance',
      h2: 'Monthly quarry invoicing at a glance',
      body: "| Step | Who | What happens |\n|---|---|---|\n| Materials set up | Admin | All the materials listed in that quarry are set up on the quarry page |\n| Client pricing | Admin | Each client can have their own price per material and fuel levy rate |\n| Dockets sent | Quarry operator | Each sent docket goes onto the quarry page as a charge |\n| Month end | Admin | See by client who's been ordering what, then invoice from all the loads put in |\n| Accounting | Admin | Create invoice pushes the invoice straight into MYOB, Xero or QuickBooks |",
    },
    {
      id: 'monthly-invoicing-as-part-of-the-quarry',
      h2: 'Monthly invoicing as part of the quarry',
      body: 'Monthly invoicing sits alongside quarry dockets for [quarry operators](/industries/quarries). For the module screens, see the [quarry module](/features/quarry), and for how CivDocs connects to your accounting software, see [integrations](/integrations). You can also compare CivDocs with quarry software on the [CivDocs vs QuarryLink page](/compare/civdocs-vs-quarrylink).',
    },
  ],
  faqs: [
    {
      question: 'How do admins invoice a quarry client for the month?',
      answer:
        "Admins see, by client, who's been ordering what for the month. When they're done for the month, they invoice the client from all the loads that have been put in. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client.",
    },
    {
      question: 'Can each quarry client have different prices?',
      answer: 'Yes. Each client can have their own price per material and their own fuel levy rate.',
    },
    {
      question: 'Can fuel levies be added to quarry invoices?',
      answer: 'Yes. Fuel levies and other charges can be added.',
    },
    {
      question: 'Which accounting software can quarry invoices go to?',
      answer: 'MYOB, Xero or QuickBooks.',
    },
    {
      question: 'When does a quarry docket become a charge?',
      answer: 'Once a docket is sent, it goes onto the quarry page as a charge, ready for the admin to invoice.',
    },
  ],
  cta: {
    h2: 'Invoice every quarry client from their loads',
    body: "Start a 14 day free trial, or book a call and we'll show you monthly quarry invoicing for your quarry.",
  },
  dateModified: '2026-12-24',
};
