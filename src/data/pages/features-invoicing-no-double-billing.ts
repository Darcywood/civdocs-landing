import type { ContentPageData } from '@/data/pages/types';

export const featuresInvoicingNoDoubleBilling: ContentPageData = {
  slug: "no-double-billing",
  route: "/features/invoicing/no-double-billing",
  title: "Avoid Double Billing on Construction Invoices | CivDocs",
  description: "Once a logbook day or charge is invoiced in CivDocs, it's marked as invoiced and the job shows what's still left to invoice. If something gets billed twice, CivDocs flags it.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Invoicing", href: "/features/invoicing" },
    { name: "No double billing" },
  ],
  h1: "Stop the same docket being billed twice",
  topAnswer: "CivDocs helps plant hire companies and civil contractors avoid double billing on invoices. Once a logbook day or charge is invoiced, it's marked as invoiced, and the job shows what's still left to invoice. If you do need to bill something twice, CivDocs flags it, and the dashboard shows every job worked but not yet on an invoice.",
  audience: "For Australian plant hire companies and civil contractors invoicing jobs at the end of the month.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/pages/wave2-jobs.webp",
    alt: "CivDocs Plant Hire Jobs list showing machines, hours, revenue, Open Job and Create Invoice",
    caption: "Plant hire jobs with hours, revenue and a Create Invoice button on each job.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "missed-charges-on-one-side-billed-twice-on-the-other",
      h2: "Missed charges on one side, billed twice on the other",
      body: "End-of-month invoicing used to mean days adding up paper dockets and retyping every line into Xero. Charges got missed. With dockets and charges spread across jobs, it was also easy to lose track of what had already been invoiced.\n\nCivDocs builds the invoice from what's logged on the job, and keeps track of what's been invoiced. See [construction invoicing](/features/invoicing) for how the invoice is built.",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs logbook day on a phone that flows through to the job for invoicing",
        caption: "CivDocs logbook day on a phone that flows through to the job for invoicing",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "how-civdocs-stops-double-billing",
      h2: "How CivDocs stops double billing",
      body: "| Step | What CivDocs does |\n|---|---|\n| A logbook day or charge is invoiced | It's marked as invoiced |\n| You open the job | The job shows what's still left to invoice |\n| Something is billed twice | CivDocs flags it |\n| You check the dashboard | Ready to invoice shows every job that's been worked but isn't on an invoice yet |",
    },
    {
      id: "whats-left-to-invoice-on-the-job",
      h2: "What's left to invoice on the job",
      body: "The [jobs](/features/jobs) overview shows, for each job, the revenue, hours worked and what's ready to be invoiced. From each job you can click Open job or Create invoice.\n\nIn the invoice builder, Add line item pulls up everything on the job that can be invoiced: logbook days, materials and charges, float fees, the lot. Filter by month, week or day, and pick a range such as the 1st to the 30th for end-of-month invoicing, then Select all. Each line shows the docket number in the description.",
    },
    {
      id: "ready-to-invoice-on-the-dashboard",
      h2: "Ready to invoice on the dashboard",
      body: "Ready to invoice on the [dashboard](/features/dashboard) shows every job that's been worked but isn't on an invoice yet. It shows the total, the number of jobs, and the age of the oldest unbilled work, so an invoice never gets missed. You can create an invoice straight from the dashboard. See [ready to claim and ready to invoice](/features/dashboard/ready-to-claim-and-invoice).",
      screenshot: {
        src: "/images/device/d-job-detail.webp",
        alt: "CivDocs job page showing invoiced days marked as invoiced and what is left to invoice",
        caption: "CivDocs job page showing invoiced days marked as invoiced and what is left to invoice",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "after-the-invoice-is-created",
      h2: "After the invoice is created",
      body: "Click Create invoice and it syncs to Xero, MYOB or QuickBooks as a draft, so you can make changes there. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support this. See [day dockets attached to the invoice](/features/invoicing/dockets-attached).",
    },
    {
      id: "no-double-billing-for-plant-hire-and-civil-work",
      h2: "No double billing for plant hire and civil work",
      body: "The same invoicing works for [plant hire companies](/plant-hire), including [end-of-month invoicing](/plant-hire/end-of-month-invoicing), and for [civil contractors](/civil-contractors) invoicing hourly work from a project. See [invoicing hourly work from civil projects](/features/invoicing/civil-projects).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs stop the same work being invoiced twice?",
      answer: "Once a logbook day or charge is invoiced, it's marked as invoiced. The job shows what's still left to invoice, and if you do need to bill something twice, CivDocs flags it.",
    },
    {
      question: "Can we see what's still left to invoice on a job?",
      answer: "Yes. The job shows what's still left to invoice, and the jobs overview shows for each job the revenue, hours worked and what's ready to be invoiced.",
    },
    {
      question: "What does Ready to invoice on the dashboard show?",
      answer: "Every job that's been worked but isn't on an invoice yet. It shows the total, the number of jobs, and the age of the oldest unbilled work, so an invoice never gets missed.",
    },
    {
      question: "Does each invoice line show which docket it came from?",
      answer: "Yes. Each line shows the docket number in the description.",
    },
    {
      question: "Can we still bill something twice if we need to?",
      answer: "Yes. If you do need to bill something twice, CivDocs flags it.",
    },
  ],
  cta: {
    h2: "Invoice every job once, and know what's left",
    body: "Start a 14 day free trial and see what's invoiced and what's still left to invoice on every job. Or book a call and we'll show you how invoicing works.",
  },
  dateModified: '2026-12-24',
};
