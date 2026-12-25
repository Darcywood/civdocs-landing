import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookOvertimeAndRateTypes: ContentPageData = {
  slug: "overtime-and-rate-types",
  route: "/features/logbook/overtime-and-rate-types",
  title: "Plant Hire Overtime, Night Shift and Inclement Weather Rates | CivDocs",
  description: "Set up custom rates in the CivDocs logbook, such as overtime, triple time, night shifts and inclement weather, so each day is charged at the right rate on the day docket and the invoice.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Logbook", href: "/features/logbook" },
    { name: "Overtime and rate types" },
  ],
  h1: "Overtime, triple time, night shift and inclement weather rates on your day dockets",
  topAnswer: "CivDocs lets plant hire companies set up custom rates in the logbook, such as overtime, triple time, night shifts and inclement weather, so each day is charged correctly on the day docket. Each machine can carry up to about 6 rates, and each employee's labour can have a charge-out rate for each type of pay.",
  audience: "For Australian plant hire companies that charge overtime, night shift or wet weather rates on top of normal hours.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/pages/features-logbook-detail.webp",
    alt: "CivDocs daily logbook for Sunday 22 November with 9 hrs 30 min logged, a completed prestart, a signed master docket, Change Hours and Add Chargeable",
    caption: "A logbook day with hours logged, a signed docket and Change Hours.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "when-the-rate-on-the-docket-doesnt-match-the-day",
      h2: "When the rate on the docket doesn't match the day",
      body: "A long Saturday, a night shift on a road job or a wet afternoon all get charged differently to a normal weekday. On paper dockets, the rate often got written in a hurry, or not at all, and the office had to work out later which hours were overtime.\n\nIn the CivDocs [logbook](/features/logbook), custom rates are set up before the crew logs the day, so the hours land on the [day docket](/features/logbook/day-dockets) at the right rate.",
    },
    {
      id: "rate-types-you-can-set-up",
      h2: "Rate types you can set up",
      body: "Custom rates can be set up so the day is charged correctly. The Notion logbook doc names these:\n\n| Rate type | Where it's set up |\n|---|---|\n| Normal | Standard rate on the machine, or the client's own rate if the job is linked to a client |\n| Overtime (time and a half, double time) | Machine rates, and labour charge-out rates on each employee |\n| Triple time | Custom rates in the logbook |\n| Night shift | Machine rates, and custom rates in the logbook |\n| Inclement weather | Machine rates, labour charge-out rates, and custom rates in the logbook |\n\nEach machine can have up to about 6 rates. Each employee's labour charge-out rates are set per type of pay, for example normal, overtime (time and a half, double time) and inclement weather.",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment-detail.webp",
        alt: "CivDocs machine page for GRD-019 showing current hours, fuel levy method, and hourly, daily and dry hire rates",
        caption: "A machine record with hourly, daily and dry hire rates at the bottom of the page.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "where-the-rate-comes-from-on-a-job",
      h2: "Where the rate comes from on a job",
      body: "Rates can't be set per job. They're set per client, and client rates always override the standard machine rates. So if a job is linked to a client with its own machine and labour rates, those client rates apply. See [per-client rates and fuel levy](/features/clients/per-client-rates-and-fuel-levy) for how client rates work.",
    },
    {
      id: "how-it-gets-onto-the-docket",
      h2: "How it gets onto the docket",
      body: "After the prestart, the operator taps Log hours, picks the times for the day and puts their breaks in. What they write under Work completed is what appears on the day docket. Once the supervisor has signed off and the day docket is created, the docket shows the machine used and the hours it was used for, labour and travel, attachments, and materials and charges.\n\nThe [supervisor sign-off](/features/logbook/supervisor-sign-off) happens on the phone, or by SMS or email if the supervisor is off site.",
    },
    {
      id: "from-the-docket-to-the-invoice",
      h2: "From the docket to the invoice",
      body: "When the office invoices the job, Add line item pulls through what's logged on the job, including machines, hours, travel and attachments. The invoice then goes to Xero, MYOB or QuickBooks as a draft. See [construction invoicing](/features/invoicing) for the full invoicing flow.",
    },
    {
      id: "charging-the-right-rate-for-plant-hire-companies",
      h2: "Charging the right rate for plant hire companies",
      body: "Custom rates sit alongside the rest of how [plant hire companies](/plant-hire) charge wet hire and hourly hire work in CivDocs. For more on how day dockets work in the industry, read [what is a plant hire docket](/blog/what-is-plant-hire-docket-australia-2026).",
    },
  ],
  faqs: [
    {
      question: "Can we charge overtime on a day docket in CivDocs?",
      answer: "Yes. Custom rates can be set up in the logbook, such as overtime, triple time, night shifts and inclement weather, so the day is charged correctly.",
    },
    {
      question: "How many rates can a machine have?",
      answer: "Up to about 6 rates per machine, for example normal, overtime (time and a half, double time), inclement weather and night shift.",
    },
    {
      question: "Can labour be charged at an overtime rate too?",
      answer: "Yes. Each employee's labour charge-out rates are set for each type of pay, for example normal, overtime (time and a half, double time) and inclement weather.",
    },
    {
      question: "Which rate applies if a client has its own rates?",
      answer: "Client rates always override the standard machine rates. Rates can't be set per job, they're set per client, so a job linked to a client is charged at that client's rates.",
    },
    {
      question: "Where does the rate show up after the day is logged?",
      answer: "On the day docket, which shows the machine used and the hours it was used for, labour and travel, attachments, and materials and charges. When you invoice the job, Add line item pulls through what's logged.",
    },
  ],
  cta: {
    h2: "Charge overtime and night shifts at the right rate",
    body: "Start a 14 day free trial and set up overtime, night shift and inclement weather rates for your machines and crew. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
