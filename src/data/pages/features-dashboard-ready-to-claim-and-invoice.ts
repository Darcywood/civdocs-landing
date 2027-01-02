import type { ContentPageData } from '@/data/pages/types';

export const featuresDashboardReadyToClaimAndInvoice: ContentPageData = {
  slug: "ready-to-claim-and-invoice",
  route: "/features/dashboard/ready-to-claim-and-invoice",
  title: "Unbilled Work Tracking for Construction: Ready to Claim and Invoice | CivDocs",
  description: "See unbilled work across your jobs and projects on the CivDocs dashboard. Ready to invoice shows the total, the number of jobs and the age of the oldest unbilled work, and ready to claim shows work not yet claimed.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Dashboard", href: "/features/dashboard" },
    { name: "Ready to claim and invoice" },
  ],
  h1: "Unbilled work tracking: what's ready to claim and ready to invoice",
  topAnswer: "CivDocs tracks unbilled work on the owner's dashboard. Ready to invoice lists every job that's been worked but isn't on an invoice yet, with the total, the number of jobs and the age of the oldest unbilled work. Ready to claim shows work done but not yet claimed on each project, with a one-click Claim button.",
  audience: "For Australian civil contractors and plant hire companies who don't want an invoice or progress claim missed.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-dashboard-owner.webp",
    alt: "CivDocs dashboard showing Ready to claim and Ready to invoice cards side by side",
    caption: "CivDocs dashboard showing Ready to claim and Ready to invoice cards side by side",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "invoices-and-claims-that-got-missed",
      h2: "Invoices and claims that got missed",
      body: "Owners were pulling different spreadsheets from all over their computer, and out of their head, to work out what was going on.\n\nThe dashboard puts what's ready to claim and what's ready to invoice on the owner's morning check, so an invoice or progress claim never gets missed.",
    },
    {
      id: "ready-to-claim-and-ready-to-invoice-side-by-side",
      h2: "Ready to claim and ready to invoice side by side",
      body: "| Dashboard card | What it shows | Who it's for |\n|---|---|---|\n| Ready to claim | Progress claims across all your projects. Work done but not yet claimed, per project, with a one-click Claim button. It also tracks the amount claimed, retention and variations | Civil contractors claiming on projects |\n| Ready to invoice | Every job that's been worked but isn't on an invoice yet. The total, the number of jobs, and the age of the oldest unbilled work | Plant hire and hourly work |\n| Forecast to claim and revenue | What you're on track to claim next month, plus a 1, 3 or 6 month revenue forecast based on what's been earned so far, and the top jobs this month | Both |\n\nThe dashboard runs month to date, with all figures ex GST.",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone, ready to be invoiced",
        caption: "CivDocs signed day docket on a phone, ready to be invoiced",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "ready-to-invoice-every-job-worked-but-not-invoiced",
      h2: "Ready to invoice: every job worked but not invoiced",
      body: "Ready to invoice shows every job that's been worked but isn't on an invoice yet, with the total, the number of jobs and the age of the oldest unbilled work. You can create an invoice straight from the dashboard, without leaving the page.\n\nFrom a plant hire job, Create invoice and Add line item pull through everything from the logbook: machines, hours, travel, attachments and the rest. See [construction invoicing](/features/invoicing) and [digital plant hire logbooks](/features/logbook).",
      screenshot: {
        src: "/images/pages/features-invoicing.webp",
        alt: "CivDocs Ready to invoice panel listing plant hire jobs with earned, invoiced and owed amounts, plus an Invoice button on each job",
        caption: "Ready to invoice lists every job worked but not yet on an invoice.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "ready-to-claim-work-done-but-not-yet-claimed",
      h2: "Ready to claim: work done but not yet claimed",
      body: "Ready to claim covers progress claims across all your projects. It shows work done but not yet claimed, per project, with a one-click Claim button, and tracks the amount claimed, retention and variations. The dashboard also shows totals across all jobs for not yet claimed, alongside over budget and running hot.\n\nCivil contractors can also invoice hourly and day-rate work straight from a project, separate from progress claims. See [civil contractors](/civil-contractors).",
    },
    {
      id: "the-rest-of-the-money-picture",
      h2: "The rest of the money picture",
      body: "Next to ready to claim and ready to invoice, the [owner dashboard](/features/dashboard) shows the forecast to claim and revenue, and project budget tracking, where every project is shown as on target, running hot or over budget. For tracking costs on civil projects, read [civil contractor job cost tracking](/blog/civil-contractor-job-cost-tracking).\n\nFor plant hire businesses, see [plant hire software](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs show unbilled work?",
      answer: "The dashboard's Ready to invoice card lists every job that's been worked but isn't on an invoice yet. It shows the total, the number of jobs and the age of the oldest unbilled work.",
    },
    {
      question: "What does Ready to claim show?",
      answer: "Progress claims across all your projects. It shows work done but not yet claimed, per project, with a one-click Claim button, and tracks the amount claimed, retention and variations.",
    },
    {
      question: "Can we create an invoice from the dashboard?",
      answer: "Yes. You can take action straight from the dashboard, such as creating an invoice, without leaving the page.",
    },
    {
      question: "Are dashboard figures including GST?",
      answer: "No. The dashboard runs month to date, with all figures ex GST.",
    },
    {
      question: "Can we see what's coming up to claim?",
      answer: "Yes. Forecast to claim and revenue shows what you're on track to claim next month, plus a 1, 3 or 6 month revenue forecast based on what's been earned so far.",
    },
  ],
  cta: {
    h2: "See what's ready to claim and ready to invoice",
    body: "Start a 14 day free trial and see your own unbilled work on the dashboard. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/best/construction-management-dashboard-australia',
      title: 'Best construction management dashboard in Australia',
      text: 'Buyer guide comparing construction management dashboards for Australian civil contractors.',
    },
  ],
  dateModified: '2026-12-24',
};
