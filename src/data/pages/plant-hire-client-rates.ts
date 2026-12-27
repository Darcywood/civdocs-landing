import type { ContentPageData } from '@/data/pages/types';

export const plantHireClientRates: ContentPageData = {
  slug: "client-rates",
  route: "/plant-hire/client-rates",
  title: "Plant Hire Charge Out Rates per Client: Machine, Labour and Fuel Levy | CivDocs",
  description: "Set different machine and labour charge-out rates for each plant hire client in CivDocs. When a job linked to that client is selected, CivDocs charges the client's rate, plus payment terms and fuel levy.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Plant hire", href: "/plant-hire" },
    { name: "Client rates" },
  ],
  h1: "Plant hire charge out rates for each client",
  topAnswer: "CivDocs lets plant hire companies set different rates for different clients, for machines and labour charge-out. If the job selected is linked to a client, CivDocs charges that client's rate instead of the machine's normal rate. Payment terms and a fuel levy can also be set for each client.",
  audience: "For plant hire companies that charge different machine and labour rates to different clients.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/pages/wave2-clients.webp",
    alt: "CivDocs Clients tab showing client cards with active jobs, total hours, last activity and revenue",
    caption: "The Clients tab shows active jobs, hours and revenue for each client.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "rate-sheets-on-paper-and-the-wrong-rate-on-the-invoice",
      h2: "Rate sheets on paper, and the wrong rate on the invoice",
      body: "Most plant hire companies have clients on different deals. One client gets a better machine rate, another pays more, and labour charge-out can change from client to client too. When those rates live on a rate sheet or in someone's head, the wrong rate ends up on the docket or the invoice, and nobody picks it up until the client does.\n\nCivDocs keeps the rates on the client, and uses them when the job linked to that client is selected.",
    },
    {
      id: "how-client-rates-work",
      h2: "How client rates work",
      body: "Set up different rates for different clients, for machines and for labour charge-out rates.\n\nFor example, a grader's normal rate is $160 an hour. You charge Client A $150 an hour and Client B $180 an hour. If the job selected is linked to Client B, CivDocs knows to charge that grader at $180 an hour instead of the normal $160.\n\n| | Normal rate | Client A | Client B |\n|---|---|---|---|\n| Grader, hourly | $160 | $150 | $180 |\n| Rate used on a job linked to the client | $160 | $150 | $180 |\n\nClients sit above jobs, like an umbrella. You don't have to attach a job to a client, but you can. More on clients is on the [clients](/features/clients) page.",
    },
    {
      id: "payment-terms-and-fuel-levy-for-each-client",
      h2: "Payment terms and fuel levy for each client",
      body: "Also set per client:\n\n- **Payment terms.**\n- **Fuel levy:** charge a percentage on top of particular machines (10%, 11%, whatever you want). Or charge against a budgeted fuel rate, for example budgeted at $2 a litre with an actual cost of $2.30. CivDocs works off what the machine burns per hour, works out the variance, and charges the client accordingly.\n\nThe fuel burn rate is set on the machine. For example, 10 litres an hour over 100 hours shows as 1,000 litres.",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment-detail.webp",
        alt: "CivDocs machine detail for GRD-019 showing hours, next service due, fuel levy method and hourly, daily and dry hire rates",
        caption: "A machine record with hours, service due, fuel levy method and rates.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "setting-up-clients",
      h2: "Setting up clients",
      body: "Clients can be created in CivDocs, brought across from Xero, or uploaded from a CSV of all your clients. Clients can sync with Xero, MYOB and QuickBooks clients. Changes don't sync back and forth, so editing a client in one system doesn't update the other.\n\nFor a new job starting off, client onboarding lets you set up a custom template that CivDocs sends to the client. They fill in their details, and the form doesn't collect bank details. When they submit, the client is created in CivDocs and also in Xero, QuickBooks or MYOB. A trade agreement pack can also be set up for the client to sign off on, sent by SMS or email with the PDFs ready to sign.",
    },
    {
      id: "seeing-what-each-client-brings-in",
      h2: "Seeing what each client brings in",
      body: "Each client shows how much revenue you've made from them and how many active jobs they have. Click into a client to see all the jobs under it, then open any job to see what's ready to be invoiced. From there, [plant hire invoicing at the end of the month](/plant-hire/end-of-month-invoicing) picks up the hours and charges on the job.\n\nClient rates sit alongside [CivDocs for plant hire companies](/plant-hire), [plant hire jobs](/features/jobs) and [profit per machine](/plant-hire/machine-profit).",
    },
  ],
  faqs: [
    {
      question: "Can I set different charge out rates for different clients?",
      answer: "Yes. Set up different rates for different clients, for machines and for labour charge-out rates. If the job selected is linked to a client, CivDocs charges that client's rate instead of the normal rate.",
    },
    {
      question: "What happens if a job isn't linked to a client?",
      answer: "Clients sit above jobs, like an umbrella, and you don't have to attach a job to a client. The client rate applies when the job selected is linked to that client.",
    },
    {
      question: "Can labour charge-out rates be different per client?",
      answer: "Yes. Client rates can be set for machines and for labour charge-out rates.",
    },
    {
      question: "How does the fuel levy work for a client?",
      answer: "You can charge a percentage on top of particular machines, such as 10% or 11%. Or charge against a budgeted fuel rate, for example budgeted at $2 a litre with an actual cost of $2.30. CivDocs works off what the machine burns per hour, works out the variance, and charges the client accordingly.",
    },
    {
      question: "Can I set payment terms for each client?",
      answer: "Yes. Payment terms can be set per client.",
    },
    {
      question: "Do client changes sync back from Xero?",
      answer: "No. Clients can sync with Xero, MYOB and QuickBooks clients, but changes don't sync back and forth. Editing a client in one system doesn't update the other.",
    },
  ],
  cta: {
    h2: "Charge every client at their agreed rate",
    body: "Start a 14 day free trial and set up your client rates in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/free-tools/calculators/wet-and-dry-plant-hire-rate',
      title: 'Wet and dry plant hire rate calculator',
      text: 'Work out an hourly and daily rate from your own owning and running costs.',
    },
    {
      href: '/case-studies/hrv-earthmoving',
      title: 'HRV Earthmoving sets different rates for different clients',
      text: 'HRV Earthmoving sets different rates for different clients.',
    },
  ],
  dateModified: '2026-12-24',
};
