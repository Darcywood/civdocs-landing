import type { ContentPageData } from '@/data/pages/types';
import { wave2Screenshots } from '@/data/pages/wave2-screenshots';

export const industriesQuarriesQuarryDockets: ContentPageData = {
  slug: 'quarry-dockets',
  route: '/industries/quarries/quarry-dockets',
  title: 'Quarry Docket App: Rego, Tonnes and Signatures on Every Docket | CivDocs',
  description:
    'CivDocs quarry dockets record the truck rego, client and exact tonnes, with driver and customer sign-off. Save as a draft or send, and the customer gets a copy by email and SMS.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Industries' },
    { name: 'Quarries', href: '/industries/quarries' },
    { name: 'Quarry dockets' },
  ],
  h1: 'Quarry docket app with rego, tonnes and signatures',
  topAnswer:
    "CivDocs quarry dockets replace the paper quarry docket book. The quarry operator puts in the truck's rego, selects the client, and enters the exact tonnes, which is how the charge is worked out. The driver signs off and the customer can sign off too, then the docket is saved as a draft or sent.",
  audience: 'For quarry operators writing dockets for trucks picking up from the quarry.',
  proof: {
    text: '"End of month invoicing takes 20 minutes, not half a day."',
    attribution: 'Harry, HLM Earthworks',
  },
  screenshot: wave2Screenshots.quarryTrucks,
  sections: [
    {
      id: 'paper-quarry-dockets',
      h2: 'Paper quarry dockets',
      body: "Quarries were writing out paper dockets, and it was a mess. Paper dockets had to be collected and matched to clients before anyone could invoice. CivDocs quarry dockets are made up on screen, and each one goes onto the quarry page as a charge once it's sent.",
    },
    {
      id: 'making-up-a-quarry-docket',
      h2: 'Making up a quarry docket',
      body: "Quarry operators log the loads going in and out in the truck tracking section of Site Diary, and make up the quarry dockets there.\n\n1. Put in the truck's rego.\n2. Select the client it's going to.\n3. Put in the exact tonnes. That's how the charge is worked out. Tonnes are typed in by hand, or can come off the weighbridge.\n4. The driver signs off, and the customer can sign off too, so everyone's signature is on it.\n5. Save as a draft, or send it straight away.",
      screenshot: {
        src: '/images/device/d-quarry-dockets-list.webp',
        alt: 'CivDocs quarry dockets list showing sent dockets by client',
        caption: 'CivDocs quarry dockets list showing sent dockets by client',
        width: 1600,
        height: 1064,
        device: 'desktop',
      },
    },
    {
      id: 'whats-on-a-quarry-docket',
      h2: "What's on a quarry docket",
      body: "| Detail | How it's entered |\n|---|---|\n| Truck rego | Put in by the quarry operator. Customers' quarry trucks can be saved by rego under Plant > Trucks, so they're quick to pick. |\n| Client | Selected by the quarry operator |\n| Tonnes | Typed in by hand, or can come off the weighbridge |\n| Signatures | The driver signs off, and the customer can sign off too |\n| Status | Saved as a draft, or sent straight away |",
    },
    {
      id: 'after-the-docket-is-sent',
      h2: 'After the docket is sent',
      body: 'Once a docket is sent, the customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice. At the end of the month, admins invoice each client from their loads. See [monthly quarry invoicing](/industries/quarries/monthly-invoicing).',
    },
    {
      id: 'quarry-dockets-as-part-of-the-quarry',
      h2: 'Quarry dockets as part of the quarry',
      body: 'Quarry dockets are one part of how [quarry operators](/industries/quarries) use CivDocs. For the module screens, including the admin quarry page, see the [quarry module](/features/quarry). Loads are logged in the same truck tracking area described on [truck tracking](/features/truck-tracking), and customers\' quarry trucks are kept in [plant and equipment](/features/plant-and-equipment).',
    },
  ],
  faqs: [
    {
      question: 'How are tonnes entered on a quarry docket?',
      answer:
        'Put in the exact tonnes. Tonnes are typed in by hand, or can come off the weighbridge. The tonnes are how the charge is worked out.',
    },
    {
      question: 'Who signs a quarry docket?',
      answer: "The driver signs off, and the customer can sign off too, so everyone's signature is on it.",
    },
    {
      question: 'Can a quarry docket be saved without sending it?',
      answer: 'Yes. Save it as a draft, or send it straight away.',
    },
    {
      question: 'How does the customer get a copy of the docket?',
      answer: 'Once a docket is sent, the customer gets a copy straight away by email and SMS.',
    },
    {
      question: "Can customers' trucks be saved for quarry dockets?",
      answer:
        "Yes. Customers' trucks coming into the quarry to pick up are saved by rego under Plant > Trucks, so they're quick to pick on a quarry docket.",
    },
  ],
  cta: {
    h2: 'Write quarry dockets once, and invoice from them',
    body: "Start a 14 day free trial, or book a call and we'll show you quarry dockets set up for your quarry.",
  },
  dateModified: '2026-12-24',
};
