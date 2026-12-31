import type { ContentPageData } from '@/data/pages/types';

export const featuresClientsPerClientRatesAndFuelLevy: ContentPageData = {
  slug: "per-client-rates-and-fuel-levy",
  route: "/features/clients/per-client-rates-and-fuel-levy",
  title: "Fuel Levy and Per-Client Rates for Plant Hire Invoices | CivDocs",
  description: "Set different machine and labour rates, payment terms and a fuel levy for each client in CivDocs. Client rates override standard machine rates on any job linked to that client.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Clients", href: "/features/clients" },
    { name: "Per-client rates and fuel levy" },
  ],
  h1: "Per-client rates and fuel levies for plant hire jobs",
  topAnswer: "CivDocs lets plant hire companies set different machine and labour rates for different clients, plus payment terms and a fuel levy for each client. Client rates always override the standard machine rates, so a job linked to a client is charged at that client's rates. The fuel levy can be a percentage or worked out against a budgeted fuel rate.",
  audience: "For Australian plant hire companies charging different clients different machine rates, and adding a fuel levy.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-client-rates.webp",
    alt: "CivDocs client profile with that client's machine rates, labour rates and fuel levy method",
    caption: "CivDocs client profile with that client's machine rates, labour rates and fuel levy method",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "one-machine-different-rates-for-different-clients",
      h2: "One machine, different rates for different clients",
      body: "Clients sit above jobs, like an umbrella. You don't have to attach a job to a client, but you can. Rates can't be set per job. They're set per client (see [clients](/features/clients)), and client rates always override the standard machine rates.\n\nFor example, a grader's normal rate is $160 an hour. You charge Client A $150 an hour and Client B $180 an hour. If the job selected is linked to Client B, CivDocs knows to charge that grader at $180 an hour instead of the normal $160.",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs logbook on a phone where the job's client rate is applied to the day",
        caption: "CivDocs logbook on a phone where the job's client rate is applied to the day",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "what-you-can-set-per-client",
      h2: "What you can set per client",
      body: "| Set per client | What it does |\n|---|---|\n| Machine rates | Charge each client its own rate for a machine, instead of the standard machine rate |\n| Labour charge-out rates | Charge each client its own labour rates |\n| Payment terms | Payment terms for that client |\n| Fuel levy (percentage) | Charge a percentage on top of particular machines, such as 10% or 11% |\n| Fuel levy (budgeted rate) | Budget a fuel rate, for example $2 a litre against an actual cost of $2.30. CivDocs works off what the machine burns per hour, works out the variance, and charges the client accordingly |",
    },
    {
      id: "how-the-fuel-levy-is-worked-out",
      h2: "How the fuel levy is worked out",
      body: "There are two ways to charge a fuel levy on a client:\n\n- **Percentage:** charge a percentage on top of particular machines, 10%, 11%, whatever you want.\n- **Budgeted fuel rate:** for example, budgeted at $2 a litre with an actual cost of $2.30. CivDocs works off what the machine burns per hour, works out the variance, and charges the client accordingly.\n\nThe fuel burn rate is set on the machine in [plant and equipment](/features/plant-and-equipment). For example, 10 litres an hour over 100 hours shows as 1,000 litres. That gives a rough fuel cost and also drives fuel levies.",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment-detail.webp",
        alt: "CivDocs machine page for GRD-019 showing fuel levy method options Price difference and Percentage of hourly rate",
        caption: "Fuel levy method on a machine, with Price difference and Percentage of hourly rate.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "where-the-fuel-levy-shows-on-the-job",
      h2: "Where the fuel levy shows on the job",
      body: "Opening a [job](/features/jobs) shows everything logged on it through the logbook and site diary, including the fuel levy, next to machine hours, attachments, labour hours, materials and charges, and allowances paid. The total revenue for the job shows at the bottom, with a Create invoice button. See [construction invoicing](/features/invoicing) for turning the job into an invoice.",
    },
    {
      id: "rate-types-on-top-of-client-rates",
      h2: "Rate types on top of client rates",
      body: "Custom rates can be set up in the logbook, such as overtime, triple time, night shifts and inclement weather, so the day is charged correctly. See [overtime and rate types](/features/logbook/overtime-and-rate-types).",
    },
    {
      id: "client-rates-for-plant-hire-companies",
      h2: "Client rates for plant hire companies",
      body: "Per-client rates are part of how [plant hire companies](/plant-hire) charge wet hire and hourly hire across different clients' jobs, and how they handle [end-of-month invoicing](/plant-hire/end-of-month-invoicing).",
    },
  ],
  faqs: [
    {
      question: "Can we charge different clients different rates for the same machine?",
      answer: "Yes. Set up different rates for different clients, for machines and for labour charge-out rates. For example, a grader with a normal rate of $160 an hour can be charged at $150 for Client A and $180 for Client B, and a job linked to Client B is charged at $180.",
    },
    {
      question: "Can we set rates per job instead of per client?",
      answer: "No. Rates can't be set per job. They're set per client, and client rates always override the standard machine rates.",
    },
    {
      question: "How does the fuel levy work for a client?",
      answer: "You can charge a percentage on top of particular machines, such as 10% or 11%, or charge against a budgeted fuel rate. With a budgeted rate, CivDocs works off what the machine burns per hour, works out the variance against the actual cost, and charges the client accordingly.",
    },
    {
      question: "Where does the machine's fuel burn rate come from?",
      answer: "It's set on the machine. For example, 10 litres an hour over 100 hours shows as 1,000 litres. This gives a rough fuel cost and also drives fuel levies.",
    },
    {
      question: "What else can we set for each client?",
      answer: "Payment terms, as well as machine rates, labour charge-out rates and the fuel levy.",
    },
    {
      question: "Where does the fuel levy show up?",
      answer: "Inside the job, which lists everything logged on it, including the fuel levy, with the total revenue at the bottom and a Create invoice button.",
    },
  ],
  cta: {
    h2: "Charge every client at their own rate",
    body: "Start a 14 day free trial and set up machine rates, labour rates and fuel levies for each of your clients. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
