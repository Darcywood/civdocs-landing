import type { ContentPageData } from '@/data/pages/types';
import { wave2Screenshots } from '@/data/pages/wave2-screenshots';

export const industriesQuarries: ContentPageData = {
  slug: 'quarries',
  route: '/industries/quarries',
  title: 'Quarry Management Software Australia: Dockets and Invoicing | CivDocs',
  description:
    'CivDocs for Australian quarry operators. Quarry dockets with rego, tonnes and signatures, loads tracked in and out, and monthly client invoicing sent to MYOB, Xero or QuickBooks.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Industries' },
    { name: 'Quarries' },
  ],
  h1: 'Quarry management software for Australian quarry operators',
  topAnswer:
    'CivDocs is quarry management software for Australian quarry operators. Quarry operators log loads going in and out and make up quarry dockets with the truck rego, client, tonnes and signatures. Each docket becomes a charge, and at the end of the month admins invoice each client from their loads, straight into MYOB, Xero or QuickBooks.',
  audience: 'For quarry operators and quarry office staff who write dockets and invoice clients each month.',
  proof: {
    text: '"End of month invoicing takes 20 minutes, not half a day."',
    attribution: 'Harry, HLM Earthworks',
  },
  screenshot: {
    src: '/images/device/d-quarry-admin.webp',
    alt: 'CivDocs quarry admin page with the price list, open orders and customers',
    caption: 'CivDocs quarry admin page with the price list, open orders and customers',
    width: 1600,
    height: 1064,
    device: 'desktop',
  },
  sections: [
    {
      id: 'paper-dockets-and-hours-in-a-spreadsheet',
      h2: 'Paper dockets and hours in a spreadsheet',
      body: "Quarries were writing out paper dockets, and it was a mess. It took hours and hours in a spreadsheet to work out which invoice to send to which client, because there was no accounting integration. Now you click a button and the invoice goes straight into MYOB, Xero or QuickBooks, ready to send. Darcy's estimate is that about a 10 hour invoicing job turned into 30 seconds.",
    },
    {
      id: 'what-a-quarry-gets-with-civdocs',
      h2: 'What a quarry gets with CivDocs',
      body: "| Part of the quarry | What CivDocs does | More detail |\n|---|---|---|\n| Quarry dockets | Operators put in the truck's rego, the client, and the exact tonnes, and the driver and customer can sign off | [Quarry dockets](/industries/quarries/quarry-dockets) |\n| Monthly invoicing | Admins see by client who's been ordering what for the month, then invoice each client from their loads | [Monthly quarry invoicing](/industries/quarries/monthly-invoicing) |\n| Client pricing | Each client can have their own price per material and their own fuel levy rate | [Per-client pricing and fuel levies](/industries/quarries/per-client-pricing) |\n| Truck tracking | Loads going in and out are logged in the truck tracking section of Site Diary | [Truck tracking](/features/truck-tracking) |\n| Trucks | Customers' trucks coming into the quarry are saved by rego, so they're quick to pick on a quarry docket | [Plant and equipment](/features/plant-and-equipment) |\n| The module itself | How the quarry page and quarry dockets work, screen by screen | [Quarry module](/features/quarry) |",
    },
    {
      id: 'dockets-that-reach-the-customer-straight-away',
      h2: 'Dockets that reach the customer straight away',
      body: "Once a quarry docket is sent, the customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice. The driver signs off, and the customer can sign off too, so everyone's signature is on it.",
      screenshot: wave2Screenshots.quarryTrucks,
    },
    {
      id: 'month-end-by-client',
      h2: 'Month end, by client',
      body: "Admins can see, by client, who's been ordering what for the month. When they're done for the month, they invoice the client from all the loads that have been put in. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client. Fuel levies and other charges can be added.",
    },
    {
      id: 'quarries-that-also-run-trucks-plant-hire-or-civil-work',
      h2: 'Quarries that also run trucks, plant hire or civil work',
      body: 'Many quarries also run trucks, plant hire or civil work. CivDocs covers the plant hire [logbook](/features/logbook), [prestarts](/features/prestarts), [plant and equipment](/features/plant-and-equipment) and civil project costs in the same system, so the quarry isn\'t run in a separate app. See how CivDocs compares with quarry software on the [CivDocs vs QuarryLink page](/compare/civdocs-vs-quarrylink).',
    },
    {
      id: 'turning-the-quarry-module-on',
      h2: 'Turning the quarry module on',
      body: "The quarry module is turned on with the quarry toggle in Settings > Organisations. If you run a quarry and want to see it set up for your materials and clients, book a call and we'll walk you through it.",
    },
  ],
  faqs: [
    {
      question: 'Who is CivDocs quarry software for?',
      answer:
        "It's for businesses running quarries. The quarry module is turned on with the quarry toggle in Settings > Organisations.",
    },
    {
      question: 'Where do quarry operators make dockets?',
      answer:
        'Quarry operators log the loads going in and out in the truck tracking section of Site Diary, and make up the quarry dockets there.',
    },
    {
      question: 'How does the customer get their quarry docket?',
      answer: 'Once a docket is sent, the customer gets a copy straight away by email and SMS.',
    },
    {
      question: 'Can each client have their own prices?',
      answer: 'Yes. Each client can have their own price per material and their own fuel levy rate.',
    },
    {
      question: 'Which accounting software do quarry invoices go to?',
      answer: 'Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client.',
    },
  ],
  cta: {
    h2: 'Get quarry dockets and monthly invoices off paper',
    body: "Start a 14 day free trial, or book a call and we'll show you how quarry dockets and monthly invoicing work for your quarry.",
  },
  dateModified: '2026-12-24',
};
