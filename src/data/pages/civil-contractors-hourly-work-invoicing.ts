import type { ContentPageData } from '@/data/pages/types';

export const civilContractorsHourlyWorkInvoicing: ContentPageData = {
  slug: "hourly-work-invoicing",
  route: "/civil-contractors/hourly-work-invoicing",
  title: "Civil Contractor Invoicing Software: Hourly and Day-Rate Work from a Project | CivDocs",
  description: "CivDocs is civil contractor invoicing software. Turn on invoicing for a project, create day dockets, then pick a date range and Select all to invoice hourly and day-rate work as a draft in Xero, MYOB or QuickBooks.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Civil contractors", href: "/civil-contractors" },
    { name: "Hourly work invoicing" },
  ],
  h1: "Civil contractor invoicing software for hourly work on projects",
  topAnswer: "CivDocs is civil contractor invoicing software that invoices hourly and day-rate work straight from a civil contractor project, without flicking over to plant hire view. Turn on invoicing in the project settings, create the day dockets, then click Create invoice in Projects, pick the date range and Select all. It syncs to Xero, MYOB or QuickBooks as a draft.",
  audience: "For civil contractors who do hourly and day-rate work on their projects, on top of progress claims.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/pages/features-invoicing.webp",
    alt: "CivDocs Ready to invoice panel listing jobs with earned, invoiced and owed amounts",
    caption: "Ready to invoice on the CivDocs dashboard, with each job's earned and owed amounts.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "hourly-work-on-projects-that-never-got-invoiced-properly",
      h2: "Hourly work on projects that never got invoiced properly",
      body: "Civil contractors had the same pain as plant hire invoicing: days adding up paper dockets, retyping lines into Xero, missed charges, and disputes when dockets weren't attached. On top of that, some ran a separate system or spreadsheet just for hire work, jumping between apps, and hourly work on projects never got invoiced properly.\n\nCivDocs invoices that hourly and day-rate work from the project itself.",
    },
    {
      id: "invoicing-hourly-work-from-a-project-step-by-step",
      h2: "Invoicing hourly work from a project, step by step",
      body: "Hourly work invoicing is separate from progress claims.\n\n1. **Turn on invoicing.** Create the project, or open its settings, and turn on invoicing.\n2. **Create the day dockets.** Create day dockets on the project as usual.\n3. **Open Create invoice.** In Projects, click Create invoice at the top. It shows all the machine and plant hours, materials and charges ready to invoice.\n4. **Pick the dates.** Pick the date range and click Select all.\n5. **Create the invoice.** Click Create invoice. It syncs to your accounting software as a draft.\n\nIt works the same as plant hire invoicing: date range, Select all, dockets attached, and a draft in Xero, MYOB or QuickBooks. For Xero and QuickBooks, the day dockets are attached to the invoice. MYOB doesn't support attaching dockets.",
    },
    {
      id: "hourly-invoicing-and-progress-claims",
      h2: "Hourly invoicing and progress claims",
      body: "Progress claims and hourly invoicing are kept separate in CivDocs.\n\n| | Progress claims | Hourly and day-rate invoicing |\n|---|---|---|\n| Used for | Claiming work done on your projects | Invoicing hourly and day-rate work straight from a project |\n| Where it shows | Ready to claim on the dashboard, per project | Create invoice at the top of Projects |\n| Separate? | Yes, invoicing hourly work is separate from progress claims | Yes |\n\nThe dashboard shows progress claims across all your projects, with work done but not yet claimed per project and a one-click Claim button. See [ready to claim and invoice](/features/dashboard/ready-to-claim-and-invoice).",
    },
    {
      id: "what-goes-on-the-invoice",
      h2: "What goes on the invoice",
      body: "Create invoice shows all the machine and plant hours, materials and charges ready to invoice. On the invoice, each line shows the docket number in the description, and the invoice lands as a draft so you can make changes in your accounting software before sending.\n\nFor plant hire jobs, the same invoice builder is used from the job, see [construction invoicing](/features/invoicing) and [day dockets attached to the invoice](/features/invoicing/dockets-attached).",
      screenshot: {
        src: "/images/pages/features-invoicing-builder.webp",
        alt: "CivDocs Create Invoice screen with master docket line items, day totals and additional fees and charges",
        caption: "Create Invoice, with docket line items and fees and charges ready to add.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "keeping-track-of-project-costs-and-budgets",
      h2: "Keeping track of project costs and budgets",
      body: "Hourly work still needs to be costed. Prestarts, timesheets, dockets and truck loads are recorded against the project and project scope, see [civil contractor job cost tracking](/civil-contractors/job-cost-tracking). The dashboard shows every project as on target, running hot or over budget, see [project budget tracking](/civil-contractors/project-budgets).\n\nHourly invoicing is one part of [CivDocs for civil contractors](/civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "Can I invoice hourly work from a civil contractor project?",
      answer: "Yes. Invoice hourly and day-rate work straight from a civil contractor project, without flicking over to plant hire view. Turn on invoicing in the project settings, then use Create invoice in Projects.",
    },
    {
      question: "How do I turn on invoicing for a project?",
      answer: "Create the project, or open its settings, and turn on invoicing.",
    },
    {
      question: "Is hourly invoicing the same as progress claims?",
      answer: "No. Invoicing hourly and day-rate work is separate from progress claims.",
    },
    {
      question: "What shows up when I click Create invoice?",
      answer: "It shows all the machine and plant hours, materials and charges ready to invoice. Pick the date range and click Select all.",
    },
    {
      question: "Where does the invoice go?",
      answer: "It syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice. MYOB doesn't support attaching dockets.",
    },
    {
      question: "Do day dockets need to be created first?",
      answer: "Yes. Make sure the day dockets are created on the project before you invoice.",
    },
  ],
  cta: {
    h2: "Invoice hourly work straight from the project",
    body: "Start a 14 day free trial and invoice your next project's hourly work from CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/civil-contractors/invoicing-software',
      title: 'Civil contractor invoicing software',
      text: 'Hourly and day-rate invoicing from civil projects, including dayworks and variations.',
    },
    {
      href: '/civil-contractors/dayworks-and-variations-invoicing',
      title: 'Dayworks and variations invoicing',
      text: 'Numbered variations, standing dayworks jobs and signed dayworks dockets.',
    },
    {
      href: '/best/civil-invoicing-software-australia',
      title: 'Best civil invoicing software in Australia',
      text: 'Buyer guide comparing civil invoicing software used by Australian contractors.',
    },
  ],
  dateModified: '2026-12-24',
};
