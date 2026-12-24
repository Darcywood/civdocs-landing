import type { ContentPageData } from '@/data/pages/types';

export const featuresQuarryQuarryDockets: ContentPageData = {
  slug: "quarry-dockets",
  route: "/features/quarry/quarry-dockets",
  title: "Creating Quarry Dockets in CivDocs: Operator Steps on Screen | CivDocs",
  description: "How quarry operators make up quarry dockets in CivDocs: open Quarry trucks in Site Works, put in the rego, pick the client, enter the tonnes, get signatures, then save as a draft or send.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Quarry", href: "/features/quarry" },
    { name: "Quarry dockets" },
  ],
  h1: "How quarry operators create quarry dockets in CivDocs",
  topAnswer: "Quarry operators create quarry dockets in CivDocs in the Quarry trucks tab of Site Works. Put in the truck's rego, select the client, and enter the exact tonnes, typed by hand or taken off the weighbridge. The driver signs off and the customer can sign off too, then save the docket as a draft or send it.",
  audience: "For quarry operators and quarry office staff using the CivDocs quarry module day to day.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/pages/wave2-quarry-trucks.webp",
    alt: "CivDocs Quarry trucks screen in Site Works with a price list, an open order for Turf Sand, and an Add truck form for load time, truck rego, customer and payment",
    caption: "Quarry trucks in Site Works, with Add truck and Day finished, and a load form for rego and customer.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "where-quarry-dockets-are-made",
      h2: "Where quarry dockets are made",
      body: "The quarry module has to be turned on first: Settings > Organisations > Quarry toggle. Once it's on, quarry operators log the loads going in and out in the truck tracking section of Site Diary, and make up the quarry dockets there. In the app that's Site Works > Quarry trucks, with Add truck and Day finished tabs.\n\nFor the quarry's side of dockets, including who signs and what the customer receives, see [quarry dockets for quarry operators](/industries/quarries/quarry-dockets). For the whole module, see the [quarry module](/features/quarry).",
    },
    {
      id: "creating-a-quarry-docket-step-by-step",
      h2: "Creating a quarry docket, step by step",
      body: "1. Open Site Works and go to the Quarry trucks tab.\n2. Put in the truck's rego.\n3. Select the client it's going to.\n4. Put in the exact tonnes. That's how the charge is worked out. Tonnes are typed in by hand, or can come off the weighbridge.\n5. The driver signs off, and the customer can sign off too, so everyone's signature is on it.\n6. Save as a draft, or send it straight away.\n\nCustomers' trucks coming into the quarry to pick up can be saved by rego under Plant > Trucks, so they're quick to pick on a quarry docket. They're kept separate from your own trucks. See [plant and equipment](/features/plant-and-equipment).",
    },
    {
      id: "the-fields-on-the-quarry-docket-screen",
      h2: "The fields on the quarry docket screen",
      body: "| Field on screen | What the operator enters |\n|---|---|\n| Load time | The time of the load |\n| Truck rego | The rego of the truck picking up |\n| Customer | The client the load is going to |\n| Tonnes | The exact tonnes, typed in or taken off the weighbridge |\n| Signatures | Driver sign-off, and customer sign-off if they sign too |",
      screenshot: {
        src: "/images/pages/wave2-quarry-trucks.webp",
        alt: "CivDocs Add truck form on Quarry trucks showing load time, truck rego, customer and Card or Account payment",
        caption: "The Add truck form, with load time, truck rego and customer fields for a quarry load.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "draft-or-send",
      h2: "Draft or send",
      body: "Save as a draft, or send it straight away. Once a docket is sent, the customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice.",
    },
    {
      id: "from-sent-docket-to-monthly-invoice",
      h2: "From sent docket to monthly invoice",
      body: "On the quarry page, admins see by client who's been ordering what for the month. When they're done for the month, they invoice the client from all the loads that have been put in. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client, with fuel levies and other charges added if needed.\n\nSee [monthly quarry invoicing](/industries/quarries/monthly-invoicing), [quarry management software](/industries/quarries) and [truck tracking](/features/truck-tracking).",
    },
  ],
  faqs: [
    {
      question: "Where do quarry operators create quarry dockets in CivDocs?",
      answer: "In the truck tracking section of Site Diary, the Quarry trucks tab under Site Works. That's where quarry operators log the loads going in and out and make up the quarry dockets.",
    },
    {
      question: "How are tonnes entered on the quarry docket screen?",
      answer: "Put in the exact tonnes. Tonnes are typed in by hand, or can come off the weighbridge. The tonnes are how the charge is worked out.",
    },
    {
      question: "Can a quarry docket be saved as a draft?",
      answer: "Yes. Save it as a draft, or send it straight away.",
    },
    {
      question: "What happens when a quarry docket is sent?",
      answer: "The customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice.",
    },
    {
      question: "How do I turn on quarry dockets?",
      answer: "The quarry toggle has to be turned on: Settings > Organisations > Quarry toggle.",
    },
    {
      question: "Can a truck's rego be picked from a saved list?",
      answer: "Customers' trucks coming into the quarry to pick up are saved by rego under Plant > Trucks, so they're quick to pick on a quarry docket.",
    },
  ],
  cta: {
    h2: "Make up quarry dockets on screen",
    body: "Start a 14 day free trial, or book a call and we'll walk your quarry operators through the docket screen.",
  },
  dateModified: "2026-12-24",
};
