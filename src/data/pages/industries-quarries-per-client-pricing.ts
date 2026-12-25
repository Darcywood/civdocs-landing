import type { ContentPageData } from '@/data/pages/types';

export const industriesQuarriesPerClientPricing: ContentPageData = {
  slug: "per-client-pricing",
  route: "/industries/quarries/per-client-pricing",
  title: "Quarry Customer Pricing and Fuel Levy: Per-Client Material Prices | CivDocs",
  description: "CivDocs lets quarry admins give each client their own price per material and their own fuel levy rate, see by client who's been ordering what for the month, and invoice each client from their loads.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Quarries", href: "/industries/quarries" },
    { name: "Per-client pricing" },
  ],
  h1: "Quarry customer pricing and fuel levies for each client",
  topAnswer: "CivDocs lets quarry admins set quarry customer pricing for each client, with their own price per material and their own fuel levy rate. Admins set up the quarry's materials and can see, by client, who's been ordering what for the month. At month end, they invoice each client from their loads, straight into MYOB, Xero or QuickBooks.",
  audience: "For quarry owners and quarry office staff who charge different material prices and fuel levies to different customers.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/pages/wave2-quarry-trucks.webp",
    alt: "CivDocs Quarry trucks screen with a price list, an open order for Turf Sand, and a form for load time, truck rego, customer and payment",
    caption: "Quarry trucks in Site Works, with open orders and a load form for rego, customer and payment.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "working-out-which-price-goes-to-which-client",
      h2: "Working out which price goes to which client",
      body: "Quarries were writing out paper dockets, and it was a mess. It took hours and hours in a spreadsheet to work out which invoice to send to which client, because there was no accounting integration. When customers are on different material prices, that spreadsheet gets harder again.\n\nWith CivDocs, each client's prices sit on the client, and the monthly invoice is built from their loads.",
    },
    {
      id: "per-client-material-prices-and-fuel-levies",
      h2: "Per-client material prices and fuel levies",
      body: "On the quarry page, admins set up all the materials listed in that quarry. Each client can have their own price per material and their own fuel levy rate. Fuel levies and other charges can be added.\n\n| Setting | How it works in CivDocs |\n|---|---|\n| Materials | Admins set up all the materials listed in that quarry |\n| Price per material | Each client can have their own price per material |\n| Fuel levy | Each client can have their own fuel levy rate |\n| Other charges | Fuel levies and other charges can be added |\n| Monthly view | Admins can see, by client, who's been ordering what for the month |",
    },
    {
      id: "from-quarry-dockets-to-the-clients-charges",
      h2: "From quarry dockets to the client's charges",
      body: "Quarry operators log the loads going in and out in the truck tracking section of Site Diary, and make up the quarry dockets there. They put in the truck's rego, select the client it's going to, and put in the exact tonnes, which is how the charge is worked out. Tonnes are typed in by hand, or can come off the weighbridge. The driver signs off, and the customer can sign off too.\n\nOnce a docket is sent, the customer gets a copy straight away by email and SMS, and it goes onto the quarry page as a charge, ready for the admin to invoice. See [quarry dockets](/industries/quarries/quarry-dockets).",
      screenshot: {
        src: "/images/pages/wave2-quarry-trucks.webp",
        alt: "CivDocs Quarry trucks screen with a price list, an open order for Turf Sand, and a form for load time, truck rego, customer and payment",
        caption: "Quarry trucks in Site Works, with open orders and a load form for rego, customer and payment.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "month-end-by-client",
      h2: "Month end, by client",
      body: "When they're done for the month, admins invoice the client from all the loads that have been put in. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client. More on the monthly routine is on [monthly quarry invoicing](/industries/quarries/monthly-invoicing).",
    },
    {
      id: "fuel-levies-on-the-plant-hire-side",
      h2: "Fuel levies on the plant hire side",
      body: "CivDocs also sets fuel levies per client for plant hire. There, a fuel levy can be a percentage on top of particular machines, or charged against a budgeted fuel rate, where CivDocs works off what the machine burns per hour and charges the variance. See [per-client charge out rates](/plant-hire/client-rates).\n\nThe quarry module is turned on with the quarry toggle in Settings > Organisations. Per-client pricing is one part of [quarry management software for Australian quarry operators](/industries/quarries), and the module itself is covered on the [quarry module](/features/quarry) page.",
    },
  ],
  faqs: [
    {
      question: "Can each quarry client have their own prices?",
      answer: "Yes. Each client can have their own price per material and their own fuel levy rate.",
    },
    {
      question: "Who sets up the quarry materials?",
      answer: "Admins set up all the materials listed in that quarry, on the quarry page.",
    },
    {
      question: "Can I see what each client has ordered?",
      answer: "Yes. Admins can see, by client, who's been ordering what for the month.",
    },
    {
      question: "How is the charge on a quarry docket worked out?",
      answer: "By the exact tonnes. Tonnes are typed in by hand, or can come off the weighbridge, and the docket goes onto the quarry page as a charge once it's sent.",
    },
    {
      question: "Can other charges be added to a quarry invoice?",
      answer: "Yes. Fuel levies and other charges can be added.",
    },
    {
      question: "Where does the quarry invoice go?",
      answer: "Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client.",
    },
  ],
  cta: {
    h2: "Give every quarry client their own prices",
    body: "Start a 14 day free trial, or book a call and we'll show you how per-client pricing works for your quarry.",
  },
  dateModified: '2026-12-24',
};
