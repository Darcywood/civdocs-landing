import type { ContentPageData } from '@/data/pages/types';
import { wave2Screenshots } from '@/data/pages/wave2-screenshots';

export const featuresQuarry: ContentPageData = {
  slug: 'quarry',
  route: '/features/quarry',
  title: 'Quarry Docket Software: Quarry Module for Dockets and Invoicing | CivDocs',
  description:
    'The CivDocs quarry module: turn it on in Settings, set up quarry materials and client prices, make quarry dockets with rego, tonnes and signatures, and invoice each client monthly.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Quarry' },
  ],
  h1: 'Quarry docket software: the CivDocs quarry module',
  topAnswer:
    "The CivDocs quarry module is quarry docket software built into CivDocs. It's turned on with the quarry toggle in Settings > Organisations. Quarry operators make quarry dockets in the truck tracking section of Site Diary, each sent docket becomes a charge on the admin quarry page, and admins invoice each client for the month from those loads.",
  audience: 'For teams setting up and using the quarry module in CivDocs.',
  proof: {
    text: '"End of month invoicing takes 20 minutes, not half a day."',
    attribution: 'Harry, HLM Earthworks',
  },
  screenshot: {
    src: '/images/device/d-quarry-admin.webp',
    alt: 'CivDocs quarry admin page with the materials price list, open orders and customers',
    caption: 'CivDocs quarry admin page with the materials price list, open orders and customers',
    width: 1600,
    height: 1064,
    device: 'desktop',
  },
  sections: [
    {
      id: 'turning-on-the-quarry-module',
      h2: 'Turning on the quarry module',
      body: 'The quarry toggle has to be turned on: Settings > Organisations > Quarry toggle. The quarry module was custom built for clients who run quarries.',
    },
    {
      id: 'how-the-quarry-module-fits-together',
      h2: 'How the quarry module fits together',
      body: "| Part | Who uses it | What happens there |\n|---|---|---|\n| Truck tracking in Site Diary | Quarry operators | Log the loads going in and out, and make up the quarry dockets |\n| Quarry page | Admins | Set up the quarry's materials, see by client who's been ordering what for the month, and invoice each client |\n| Plant > Trucks | Admins | Save customers' quarry trucks by rego, so they're quick to pick on a quarry docket |",
    },
    {
      id: 'quarry-dockets-step-by-step',
      h2: 'Quarry dockets, step by step',
      body: "1. Put in the truck's rego.\n2. Select the client it's going to.\n3. Put in the exact tonnes. That's how the charge is worked out. Tonnes are typed in by hand, or can come off the weighbridge.\n4. The driver signs off, and the customer can sign off too, so everyone's signature is on it.\n5. Save as a draft, or send it straight away.\n\nOnce a docket is sent, the customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice. More on dockets is on [quarry dockets](/industries/quarries/quarry-dockets).\n\nFor the screens quarry operators use, see [creating quarry dockets in CivDocs](/features/quarry/quarry-dockets).",
      screenshot: wave2Screenshots.quarryTrucks,
    },
    {
      id: 'the-admin-quarry-page',
      h2: 'The admin quarry page',
      body: "- Admins set up all the materials listed in that quarry.\n- They can see, by client, who's been ordering what for the month.\n- Each client can have their own price per material and their own fuel levy rate.\n- When they're done for the month, they invoice the client from all the loads that have been put in. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client.\n- Fuel levies and other charges can be added.\n\nSee [monthly quarry invoicing](/industries/quarries/monthly-invoicing) for the month-end steps.",
    },
    {
      id: 'quarry-trucks',
      h2: 'Quarry trucks',
      body: "Customers' trucks coming into the quarry to pick up are saved by rego under Plant > Trucks, so they're quick to pick on a quarry docket. They're kept separate from your own trucks. See [plant and equipment](/features/plant-and-equipment).",
    },
    {
      id: 'quarry-module-or-quarry-software-for-your-business',
      h2: 'Quarry module or quarry software for your business?',
      body: 'This page covers how the quarry module works. If you run a quarry and want to see how CivDocs fits your quarry alongside trucks, plant hire or civil work, see [quarry management software for quarry operators](/industries/quarries). Loads in and out are logged in [truck tracking](/features/truck-tracking), and invoices go to your accounting software through [integrations](/integrations).',
    },
  ],
  faqs: [
    {
      question: 'How do I turn on the quarry module?',
      answer: 'The quarry toggle has to be turned on: Settings > Organisations > Quarry toggle.',
    },
    {
      question: 'Where are quarry dockets made?',
      answer:
        'The quarry operators log the loads going in and out in the truck tracking section of Site Diary, and make up the quarry dockets there.',
    },
    {
      question: 'Who uses the quarry page?',
      answer:
        "Admins. They set up all the materials listed in that quarry, see by client who's been ordering what for the month, and invoice each client from their loads.",
    },
    {
      question: 'Can a quarry docket be saved as a draft?',
      answer: 'Yes. Save it as a draft, or send it straight away.',
    },
    {
      question: 'Where do monthly quarry invoices go?',
      answer: 'Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client.',
    },
  ],
  cta: {
    h2: 'See the quarry module set up for your quarry',
    body: "Start a 14 day free trial, or book a call and we'll walk you through the quarry module.",
  },
  relatedLinks: [
    {
      href: '/best/quarry-docket-and-invoicing-software-australia',
      title: 'Best quarry docket and invoicing software in Australia',
      text: 'Buyer guide comparing Australian quarry docket and invoicing software, with CivDocs listed first.',
    },
  ],
  dateModified: '2026-12-24',
};
