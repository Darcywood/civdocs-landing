import type { ContentPageData } from '@/data/pages/types';

export const featuresInvoicingCivilProjects: ContentPageData = {
  slug: "civil-projects",
  route: "/features/invoicing/civil-projects",
  title: "Invoice Hourly Work from a Civil Project | CivDocs",
  description: "Civil contractors can invoice hourly and day-rate work straight from a CivDocs project without switching to plant hire view mode. Pick a date range, select all, and it lands as a draft in Xero, MYOB or QuickBooks.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Invoicing", href: "/features/invoicing" },
    { name: "Civil projects" },
  ],
  h1: "Invoice hourly and day-rate work straight from a civil project",
  topAnswer: "CivDocs lets civil contractors invoice hourly and day-rate work straight from a civil contractor project, without switching over to plant hire view mode. Turn on invoicing in the project settings, create day dockets on the project as usual, then click Create invoice in Projects to see all the machine and plant hours, materials and charges ready to invoice.",
  audience: "For Australian civil contractors doing hourly or day-rate work on their projects, alongside progress claims.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: {
    src: "/images/pages/features-dashboard.webp",
    alt: "CivDocs owner dashboard showing Ready to claim across 12 projects, Ready to invoice and jobs over budget",
    caption: "The CivDocs dashboard with Ready to claim on projects and Ready to invoice.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "hourly-work-on-projects-that-never-got-invoiced-properly",
      h2: "Hourly work on projects that never got invoiced properly",
      body: "Civil contractors had the same pain as plant hire invoicing: days adding up paper dockets, retyping lines into Xero, missed charges, and disputes when dockets weren't attached. On top of that, some ran a separate system or spreadsheet just for hire work, jumping between apps, and hourly work on projects never got invoiced properly.\n\nCivDocs keeps project work and hourly work in one system.",
    },
    {
      id: "separate-from-progress-claims",
      h2: "Separate from progress claims",
      body: "Invoicing hourly and day-rate work from a project is separate from progress claims. Progress claims stay on the project as usual, and hourly work can be invoiced from the same project. See the [civil contractor dashboard](/features/dashboard) for Ready to claim.",
    },
    {
      id: "how-it-works",
      h2: "How it works",
      body: "1. Create the project (or open its settings) and turn on invoicing.\n2. Create day dockets on the project as usual.\n3. Go to Projects and click Create invoice at the top. It shows all the machine and plant hours, materials and charges ready to invoice.\n4. Pick the date range and click Select all.\n5. Click Create invoice. It syncs to your accounting software as a draft.\n\nIt works the same as plant hire [invoicing](/features/invoicing): date range, Select all, dockets attached, and a draft in Xero, MYOB or QuickBooks.",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs project day docket on a phone with labour and machine hours",
        caption: "CivDocs project day docket on a phone with labour and machine hours",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "what-it-shares-with-plant-hire-invoicing",
      h2: "What it shares with plant hire invoicing",
      body: "| Part of invoicing | How it works |\n|---|---|\n| Date range | Pick the dates, for example the 1st to the 30th, then Select all |\n| Line items | Machine and plant hours, materials and charges ready to invoice |\n| Dockets attached | For Xero and QuickBooks, the day dockets are attached to the invoice. MYOB doesn't support this |\n| Draft in accounting software | The invoice lands in Xero, MYOB or QuickBooks as a draft |\n| Already invoiced work | Once a logbook day or charge is invoiced, it's marked as invoiced |",
    },
    {
      id: "materials-and-charges-on-the-project",
      h2: "Materials and charges on the project",
      body: "On civil projects, [materials and charges](/features/jobs/materials-and-charges) go against the project cost and scope, and they're part of what's ready to invoice from the project. Day dockets on the project work the same as in the [logbook](/features/logbook).",
    },
    {
      id: "hourly-invoicing-for-civil-contractors",
      h2: "Hourly invoicing for civil contractors",
      body: "Hourly invoicing from a project suits [civil contractors](/civil-contractors) who do day works or hourly hire alongside their own projects. For job costs on projects, see [civil contractor job cost tracking](/civil-contractors/job-cost-tracking) and [crew timesheets](/civil-contractors/timesheets). See also [avoiding double billing](/features/invoicing/no-double-billing).",
    },
  ],
  faqs: [
    {
      question: "Can civil contractors invoice hourly work from a project in CivDocs?",
      answer: "Yes. CivDocs lets civil contractors invoice hourly and day-rate work straight from a civil contractor project, without switching over to plant hire view mode.",
    },
    {
      question: "How do we turn on invoicing for a project?",
      answer: "Create the project, or open its settings, and turn on invoicing.",
    },
    {
      question: "What shows up when we click Create invoice in Projects?",
      answer: "All the machine and plant hours, materials and charges ready to invoice on the project.",
    },
    {
      question: "Is invoicing hourly work from a project the same as a progress claim?",
      answer: "No. It's separate from progress claims.",
    },
    {
      question: "Where does the invoice go after it's created?",
      answer: "It syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice.",
    },
  ],
  cta: {
    h2: "Invoice hourly work without leaving your projects",
    body: "Start a 14 day free trial and invoice hourly and day-rate work straight from your civil projects. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    {
      href: '/case-studies/fogarty-earthmoving',
      title: 'Customer story',
      text: 'How Fogarty Earthmoving stopped missing attachments and float fees.',
    },
  ],
  dateModified: '2026-12-24',
};
