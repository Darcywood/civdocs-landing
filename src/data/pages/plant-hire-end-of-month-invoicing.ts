import type { ContentPageData } from '@/data/pages/types';

export const plantHireEndOfMonthInvoicing: ContentPageData = {
  slug: "end-of-month-invoicing",
  route: "/plant-hire/end-of-month-invoicing",
  title: "Plant Hire Invoicing Software: End-of-Month Invoicing from Dockets | CivDocs",
  description: "Plant hire invoicing software that builds invoices from signed day dockets. Pick the month's date range, click Select all, and the invoice lands in Xero, MYOB or QuickBooks as a draft.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Plant hire", href: "/plant-hire" },
    { name: "End-of-month invoicing" },
  ],
  h1: "Plant hire invoicing software for end of month",
  topAnswer: "CivDocs is plant hire invoicing software that builds each month's invoices from signed day dockets. Open the job, click Create invoice and Add line item, pick the date range, such as the 1st to the 30th, and Select all. Every chargeable item for those dates is pulled in, and the invoice lands in Xero, MYOB or QuickBooks as a draft.",
  audience: "For Australian plant hire companies invoicing wet hire and hourly hire jobs at the end of the month.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-invoice-builder.webp",
    alt: "CivDocs Create Invoice screen with a month of day dockets selected for a job",
    caption: "CivDocs Create Invoice screen with a month of day dockets selected for a job",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-end-of-month-used-to-take",
      h2: "What end of month used to take",
      body: "At the end of the month, the office collected everyone's paper docket books and added up the machine hours, attachments and float fees by hand, hoping nothing got missed. A lot of the time things did get missed. Then it all had to be typed into Xero manually, and clients disputed invoices when the dockets weren't attached.\n\nHarry at HLM Earthworks says end of month invoicing now takes 20 minutes, not half a day.",
    },
    {
      id: "end-of-month-invoicing-for-a-job-step-by-step",
      h2: "End-of-month invoicing for a job, step by step",
      body: "Invoicing starts from Side menu > Jobs. Click Create invoice on the job in the jobs list, or open the job and click Create invoice. The dashboard also shows everything that's ready to invoice, and you can invoice from there.\n\n1. Go to Jobs and click Create invoice on the job.\n2. Pick the client contact from your accounting software's contact list (Xero, MYOB or QuickBooks connected).\n3. Click Add line item. It pulls up everything on the job that can be invoiced: logbook days, materials and charges, float fees, the lot.\n4. Filter by month and pick the date range, for example the 1st to the 30th.\n5. Click Select all.\n6. Turn on Combine line items or PO if you need them.\n7. Click Create invoice. It lands in Xero, MYOB or QuickBooks as a draft, with dockets attached for Xero and QuickBooks.\n8. Check it and send it from your accounting software.\n\nEach line shows the docket number in the description. Tax is shown at the bottom, and you can leave that to your accounting software.",
      screenshot: {
        src: "/images/device/d-jobs-list.webp",
        alt: "CivDocs Plant Hire Jobs list showing jobs with Create Invoice",
        caption: "CivDocs Plant Hire Jobs list showing jobs with Create Invoice",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "invoice-options",
      h2: "Invoice options",
      body: "| Option | What it does |\n|---|---|\n| Filter by date | Filter by month, week or day, or pick any date range, and it grabs every chargeable item on that job in that time frame |\n| Combine line items | Pushes the lines through as a bulk amount of hours instead of line by line |\n| PO | The client's PO number is stored on the CivDocs job. With this on, it goes into the PO field on the Xero invoice |\n| Dockets attached | For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support this |\n\nMore on attachments in [day dockets attached to the invoice](/features/invoicing/dockets-attached).",
    },
    {
      id: "no-double-billing",
      h2: "No double billing",
      body: "Once a logbook day or charge is invoiced, it's marked as invoiced, and the job shows what's still left to invoice. If you do need to bill something twice, CivDocs flags it. That matters at the end of the month, when several people might be invoicing different jobs at once.",
    },
    {
      id: "a-month-of-master-dockets-in-one-invoice",
      h2: "A month of master dockets in one invoice",
      body: "On big hourly hire sites using [master day dockets](/features/logbook/master-day-dockets), all the machines' rates go under that job, ready to invoice at the end of the month. Select the master dockets, for example Master Docket 5 or every master docket for the whole month, and click Create invoice.",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone that feeds the end of month invoice",
        caption: "CivDocs signed day docket on a phone that feeds the end of month invoice",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "where-the-charges-come-from",
      h2: "Where the charges come from",
      body: "Every line on the invoice comes from what was logged on the job through the logbook and site diary: machine hours, attachments, labour hours, materials and charges, fuel levy and allowances paid. Rates come from the [client the job is linked to](/features/clients), so a client with its own machine or labour rates is charged at those rates. See [plant hire jobs](/features/jobs) for what a job shows.\n\nFor invoices going to Xero, see [Xero invoicing from dockets](/integrations/xero/invoicing). For the full invoicing feature, see [construction invoicing from dockets](/features/invoicing), and for everything CivDocs does for [plant hire companies](/plant-hire), start at the plant hire page. Wet hire days start as [wet hire dockets](/plant-hire/wet-hire-dockets).",
    },
  ],
  faqs: [
    {
      question: "How long does end-of-month invoicing take with CivDocs?",
      answer: "Harry at HLM Earthworks says end of month invoicing takes 20 minutes, not half a day. You pick the date range, click Select all and create the invoice, instead of adding up paper dockets and retyping them.",
    },
    {
      question: "Can I invoice a whole month for a job in one go?",
      answer: "Yes. Click Add line item, filter by month or pick the date range, for example the 1st to the 30th, then click Select all. It grabs every chargeable item on that job in that time frame.",
    },
    {
      question: "Where does the invoice go once it's created?",
      answer: "It syncs to Xero, MYOB or QuickBooks as a draft, so you can make changes there, then check it and send it from your accounting software.",
    },
    {
      question: "Are the day dockets attached to the invoice?",
      answer: "For Xero and QuickBooks, yes. The day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support attaching the dockets.",
    },
    {
      question: "How does CivDocs stop the same day being invoiced twice?",
      answer: "Once a logbook day or charge is invoiced, it's marked as invoiced, and the job shows what's still left to invoice. If something would be billed twice, CivDocs flags it.",
    },
    {
      question: "Can we invoice from the dashboard instead of the job?",
      answer: "Yes. The dashboard shows everything that's ready to invoice, and you can invoice from there as well as from the Jobs page or the job itself.",
    },
  ],
  cta: {
    h2: "Get end of month invoicing down to minutes",
    body: "Start a 14 day free trial and build next month's invoices from signed day dockets. Or book a call and we'll show you how it works for your jobs.",
  },
  relatedLinks: [
    {
      href: '/case-studies/hlm-earthworks',
      title: 'Customer story',
      text: 'How HLM Earthworks does end-of-month invoicing in 20 minutes.',
    },
    {
      href: '/case-studies/hrv-earthmoving',
      title: 'HRV Earthmoving',
      text: 'Stopped paying an employee to drive around collecting paper dockets, and saves around 30 hours a week.',
    },
    {
      href: '/best/plant-hire-invoicing-software-australia',
      title: 'Best plant hire invoicing software in Australia',
      text: 'Comparing plant hire software? See invoicing options for Xero, MYOB and QuickBooks.',
    },
    {
      href: '/best/plant-hire-software-australia',
      title: 'Best plant hire software in Australia',
      text: 'A multi-option guide to plant hire software used by Australian fleets.',
    },
    {
      href: '/plant-hire/crane-hire-invoicing',
      title: 'Crane hire invoicing',
      text: 'Date-range crane invoicing from signed dockets into Xero, MYOB or QuickBooks.',
    },
    {
      href: '/plant-hire/hourly-plant-hire-invoicing',
      title: 'Hourly plant hire invoicing',
      text: 'Hourly machine rates, client rate cards, attachments, combos and floats on the invoice.',
    },
    {
      href: '/plant-hire/wet-hire-invoicing',
      title: 'Wet hire invoicing',
      text: 'Operated wet hire invoicing from signed day dockets and Master Day Dockets.',
    },
    {
      href: '/plant-hire/dry-hire-invoicing',
      title: 'Dry hire invoicing',
      text: 'Dispatch-linked dry hire machine and attachment billing.',
    },
    {
      href: '/plant-hire/earthmoving-invoicing-software',
      title: 'Earthmoving invoicing software',
      text: 'Machine hours, attachments, truck loads, materials and floats for earthmoving fleets.',
    },
  ],
  dateModified: '2026-12-24',
};
