import type { ContentPageData } from '@/data/pages/types';

export const featuresPayrollAllowances: ContentPageData = {
  slug: "allowances",
  route: "/features/payroll/allowances",
  title: "Travel Allowance App for Construction: Allowances and Yard Fuel | CivDocs",
  description: "Set up allowances in CivDocs: long-distance travel worked out from the yard by distance and rate per km, yard fuel against pay, meal, trip and site allowances, and charge-backs to clients.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Payroll", href: "/features/payroll" },
    { name: "Allowances" },
  ],
  h1: "Travel allowances, site allowances and yard fuel for construction crews",
  topAnswer: "CivDocs allowances are set up in Settings > Allowances: long-distance travel worked out automatically from the yard by distance and rate per kilometre, yard fuel taken from or reimbursed through pay, and meal, trip and site allowances, plus custom ones. Crew claim them with Add allowance in the logbook or timesheet, and you can charge them back to chosen clients.",
  audience: "For Australian civil contractors and plant hire companies that pay travel, meal or site allowances, or track fuel taken from the yard.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/pages/integrations-xero.webp",
    alt: "CivDocs Xero Account Mappings screen mapping Labour, Machine Hire, Machine Attachments, Allowances and progress claims to Xero accounts",
    caption: "Allowances mapped with the other CivDocs cost categories on the Xero connection.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "allowances-missed-in-payroll",
      h2: "Allowances missed in payroll",
      body: "Allowances used to be scribbled on timesheets and missed in payroll. There were arguments over travel kilometres, yard fuel was never tracked, and allowances were never charged back to the client. CivDocs keeps the allowance list, the travel distance and the yard fuel in one place, and allowances go through to payroll with the hours.",
    },
    {
      id: "long-distance-travel-from-the-yard",
      h2: "Long-distance travel from the yard",
      body: "Set your yard location, then set up custom long-distance travel allowances with a distance threshold from the yard and a rate per kilometre. The distance is worked out automatically from the yard to the job using Google Maps (Matrix API).\n\n1. Go to Settings > Allowances.\n2. Set the yard location.\n3. Add a travel allowance with a distance threshold and rate per km.",
    },
    {
      id: "yard-fuel-against-pay",
      h2: "Yard fuel against pay",
      body: "Employees enter how much fuel they've taken from the yard. It works both ways: company fuel can be taken out of their pay, or fuel they've paid for themselves can be reimbursed.",
    },
    {
      id: "the-allowance-list",
      h2: "The allowance list",
      body: "| Allowance | How it works |\n|---|---|\n| Long-distance travel | Distance threshold from the yard and a rate per km, with the distance worked out automatically |\n| Yard fuel | Employees enter fuel taken from the yard. Company fuel can come out of pay, or fuel they paid for can be reimbursed |\n| Meal, trip, site and others | Generic allowances already set up |\n| Custom allowances | Make your own, for example an asbestos allowance |\n| From Xero | Allowances are also pulled in from Xero |",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs logbook on a phone where travel hours are logged for the day",
        caption: "CivDocs logbook on a phone where travel hours are logged for the day",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "claiming-allowances",
      h2: "Claiming allowances",
      body: "An Add allowance button in both the logbook and timesheets brings up the company's list of allowances. The crew member taps Add allowance and picks the allowance from the list. Allowances go through to payroll with the hours. See [payroll sync from site hours](/features/payroll) and [plant hire logbook](/features/logbook). Civil crews log hours and allowances on [timesheets and leave](/features/timesheets-and-leave).",
    },
    {
      id: "charging-allowances-back-to-the-client",
      h2: "Charging allowances back to the client",
      body: "Turn on charging for the clients and jobs you want to charge, and the allowance pushes through to the invoice. You have full control over the price, for example pay the employee $40 for travel and charge the client $50.\n\nTo set it up: go to Settings > Allowances, add the allowance with its rate, then turn on charging for the clients or jobs and set the client rate. See [construction invoicing](/features/invoicing) and [overtime rules](/features/payroll/overtime-rules).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs work out long-distance travel?",
      answer: "Set your yard location and a travel allowance with a distance threshold and rate per kilometre. The distance is worked out automatically from the yard to the job using Google Maps (Matrix API).",
    },
    {
      question: "Can yard fuel be taken out of an employee's pay?",
      answer: "Yes. Employees enter how much fuel they've taken from the yard. Company fuel can be taken out of their pay, or fuel they've paid for themselves can be reimbursed.",
    },
    {
      question: "Can we create our own allowances?",
      answer: "Yes. Generic allowances such as meal, trip and site are already set up, and you can make your own custom ones, for example an asbestos allowance. Allowances are also pulled in from Xero.",
    },
    {
      question: "How do crew claim an allowance?",
      answer: "In the logbook or timesheet, tap Add allowance and pick the allowance from the company's list. Allowances go through to payroll with the hours.",
    },
    {
      question: "Can allowances be charged back to the client?",
      answer: "Yes. Turn on charging for the clients and jobs you want to charge, and the allowance pushes through to the invoice. You control the price, for example pay the employee $40 for travel and charge the client $50.",
    },
    {
      question: "Where are allowances set up?",
      answer: "In Settings, in plant hire view mode, under Allowances.",
    },
  ],
  cta: {
    h2: "Stop chasing allowances on timesheets",
    body: "Start a 14 day free trial and set up your allowances. Or book a call and we'll set up travel, fuel and charge-backs for your crew.",
  },
  dateModified: "2026-12-24",
  relatedLinks: [
    {
      href: '/free-tools/templates/weekly-timesheet',
      title: 'Free weekly timesheet template',
      text: 'A blank weekly timesheet with blank allowance fields for site, meal or travel.',
    },
    {
      href: '/best/civil-construction-timesheet-app-australia',
      title: 'Best civil construction timesheet app in Australia',
      text: 'Buyer guide comparing civil construction timesheet apps, with CivDocs listed first.',
    },
    {
      href: '/best/construction-payroll-software-australia',
      title: 'Best construction payroll software in Australia',
      text: 'Buyer guide comparing construction payroll software for Australian civil contractors.',
    },
  ],
};
