import type { ContentPageData } from '@/data/pages/types';

export const featuresClients: ContentPageData = {
  slug: "clients",
  route: "/features/clients",
  title: "Client Management for Plant Hire: Per-Client Rates and Revenue | CivDocs",
  description: "Client management for plant hire in CivDocs. Keep clients above their jobs, set machine and labour rates, payment terms and fuel levy for each client, and see each client's revenue and active jobs.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Clients" },
  ],
  h1: "Client management for plant hire, with rates for each client",
  topAnswer: "CivDocs client management for plant hire keeps each client above their jobs, like an umbrella. Set different machine and labour charge-out rates, payment terms and fuel levy for each client, and CivDocs charges the right rate on any job linked to that client. Each client shows its revenue and number of active jobs.",
  audience: "For Australian plant hire companies charging different clients different machine and labour rates.",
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
      id: "when-the-client-list-was-on-paper",
      h2: "When the client list was on paper",
      body: "Companies used to keep their client list on a piece of paper. They didn't really know how much they'd made off each client, who was ready to be invoiced, or which jobs were running where.\n\nIn CivDocs, clients sit above jobs. You don't have to attach a job to a client, but you can, and when you do, that client's rates apply to the job.",
    },
    {
      id: "adding-clients",
      h2: "Adding clients",
      body: "Put in the client's details. Clients can sync with Xero, MYOB and QuickBooks clients, and you can bring your existing clients across from Xero, or upload a CSV of all your clients.\n\nChanges don't sync back and forth: editing a client in one system doesn't update the other.",
    },
    {
      id: "rates-payment-terms-and-fuel-levy-for-each-client",
      h2: "Rates, payment terms and fuel levy for each client",
      body: "Set up different rates for different clients, for machines and for labour charge-out rates.\n\nFor example, a grader's normal rate is $160 an hour. You charge Client A $150 an hour and Client B $180 an hour. If the job selected is linked to Client B, CivDocs knows to charge that grader at $180 an hour instead of the normal $160.\n\n| Set per client | What it does |\n|---|---|\n| Machine rates | Charge each client its own rate for a machine, instead of the standard machine rate |\n| Labour charge-out rates | Charge each client its own labour rates |\n| Payment terms | Payment terms for that client |\n| Fuel levy (percentage) | Charge a percentage on top of particular machines, such as 10% or 11% |\n| Fuel levy (budgeted rate) | Budget a fuel rate, for example $2 a litre against an actual cost of $2.30. CivDocs works off what the machine burns per hour, works out the variance, and charges the client accordingly |\n\nMore on [plant hire charge out rates per client](/plant-hire/client-rates).",
      screenshot: {
        src: "/images/pages/wave2-clients.webp",
        alt: "CivDocs Clients tab showing client cards with active jobs, total hours, last activity and revenue",
        caption: "Client cards on the Jobs page, with active jobs, hours and revenue for each client.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "trade-agreements-and-client-onboarding",
      h2: "Trade agreements and client onboarding",
      body: "**Trade agreement pack.** Set one up for the client to sign off on. It's sent by SMS or email with the PDFs ready to sign. The signed copy comes back to the CivDocs account and to every admin's email.\n\n**Client onboarding.** For a new job starting off, set up a custom template that CivDocs sends to the client. They fill in their details. The form doesn't collect bank details. When they submit, the client is created in CivDocs and also in Xero, QuickBooks or MYOB. More on [client onboarding forms and trade agreement packs](/features/clients/client-onboarding).",
    },
    {
      id: "inside-a-client",
      h2: "Inside a client",
      body: "Clients sit on top of jobs. Each client shows how much revenue you've made from them and how many active jobs they have. Click into a client to see all the jobs under it, then open any job to see what's ready to be invoiced.\n\nThe Clients tab sits next to Jobs on the Jobs page. See [plant hire jobs](/features/jobs) for what each job shows, and [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing) for turning what's ready into an invoice. For companies using Xero, see [CivDocs and Xero](/integrations/xero). See the [digital plant hire logbook](/features/logbook) for where the hours on each job start. Clients are part of how CivDocs works for [plant hire companies](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "Can we charge different clients different rates for the same machine?",
      answer: "Yes. Set up different rates for different clients, for machines and for labour charge-out rates. For example, a grader with a normal rate of $160 an hour can be charged at $150 for Client A and $180 for Client B, and a job linked to Client B is charged at $180.",
    },
    {
      question: "Does every job have to be linked to a client?",
      answer: "No. Clients sit above jobs like an umbrella. You don't have to attach a job to a client, but you can.",
    },
    {
      question: "Can we bring our existing clients into CivDocs?",
      answer: "Yes. Clients can sync with Xero, MYOB and QuickBooks clients, and you can bring your existing clients across from Xero, or upload a CSV of all your clients. Changes don't sync back and forth.",
    },
    {
      question: "How does the fuel levy work for a client?",
      answer: "You can charge a percentage on top of particular machines, such as 10% or 11%, or charge against a budgeted fuel rate. With a budgeted rate, CivDocs works off what the machine burns per hour, works out the variance against the actual cost, and charges the client accordingly.",
    },
    {
      question: "Can clients sign a trade agreement through CivDocs?",
      answer: "Yes. Set up a trade agreement pack for the client to sign off on. It's sent by SMS or email with the PDFs ready to sign, and the signed copy comes back to the CivDocs account and to every admin's email.",
    },
    {
      question: "What does each client show?",
      answer: "Each client shows how much revenue you've made from them and how many active jobs they have. Click into a client to see all the jobs under it, then open any job to see what's ready to be invoiced.",
    },
  ],
  cta: {
    h2: "Charge every client the right rate",
    body: "Start a 14 day free trial and set up your clients and their rates in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/clients/per-client-rates-and-fuel-levy",
      title: "Per-client rates and fuel levy",
      text: "Machine and labour rates, payment terms and a fuel levy for each client, as a percentage or against a budgeted fuel rate.",
    },
    {
      href: "/features/clients/client-onboarding",
      title: "Client onboarding forms and trade agreement packs",
      text: "Send custom client onboarding forms and trade agreement PDFs by SMS or email.",
    },
  ],
  dateModified: '2026-12-24',
};
