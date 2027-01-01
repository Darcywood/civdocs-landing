import type { ContentPageData } from '@/data/pages/types';

export const featuresInvoicingDocketsAttached: ContentPageData = {
  slug: "dockets-attached",
  route: "/features/invoicing/dockets-attached",
  title: "Invoice with Dockets Attached in Xero and QuickBooks | CivDocs",
  description: "Send an invoice with dockets attached. CivDocs invoices sync to Xero and QuickBooks as drafts with the day dockets attached, combined into PDFs of about 10 dockets each, so clients can check the hours.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Invoicing", href: "/features/invoicing" },
    { name: "Dockets attached" },
  ],
  h1: "Invoices with day dockets attached in Xero and QuickBooks",
  topAnswer: "CivDocs sends invoices to Xero and QuickBooks with the day dockets attached. Click Create invoice and it syncs to Xero, MYOB or QuickBooks as a draft, and for Xero and QuickBooks the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support this. Each invoice line shows its docket number.",
  audience: "For Australian plant hire companies whose clients want the signed dockets with every invoice.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-invoice-builder.webp",
    alt: "CivDocs Create Invoice screen with master docket lines for machines, labour and attachments",
    caption: "CivDocs Create Invoice screen with master docket lines for machines, labour and attachments",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "why-clients-dispute-invoices-without-dockets",
      h2: "Why clients dispute invoices without dockets",
      body: "One of the problems plant hire invoicing used to have was clients disputing invoices because the dockets weren't attached. The office would send the invoice, then have to dig out the signed dockets and send them separately when the client queried the hours.\n\nWith CivDocs, the dockets that were signed on site go with the invoice into Xero or QuickBooks.",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone, attached to the invoice in Xero and QuickBooks",
        caption: "CivDocs signed day docket on a phone, attached to the invoice in Xero and QuickBooks",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "how-dockets-get-attached",
      h2: "How dockets get attached",
      body: "1. Build the invoice from the job: click Create invoice, pick the client contact, click Add line item, pick the date range and click Select all.\n2. Each line shows the docket number in the description.\n3. Click Create invoice. It syncs to Xero, MYOB or QuickBooks as a draft.\n4. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. The attached dockets are the same branded PDFs, with your logo and company colours, that were emailed to the job's recipients.\n5. Check it and send it from your accounting software.\n\nSee [construction invoicing from dockets](/features/invoicing) for the full invoice builder.",
      screenshot: {
        src: "/images/device/d-day-dockets-list.webp",
        alt: "CivDocs Day Dockets list showing the signed dockets that get attached to the invoice",
        caption: "CivDocs Day Dockets list showing the signed dockets that get attached to the invoice",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "dockets-attached-by-accounting-software",
      h2: "Dockets attached by accounting software",
      body: "| Accounting software | Invoice from CivDocs | Day dockets attached to the invoice |\n|---|---|---|\n| Xero | Lands as a draft | Yes, combined into PDFs of about 10 dockets each |\n| QuickBooks | Lands as a draft | Yes, combined into PDFs of about 10 dockets each |\n| MYOB | Lands as a draft | No. MYOB doesn't support attaching the dockets |\n\nThe dockets themselves are still numbered and searchable in CivDocs whatever accounting software you use. Every docket has its own number, and you can search the docket number in the Jobs menu, so an MYOB user can still find and send a docket if a client asks.",
    },
    {
      id: "which-dockets-get-attached",
      h2: "Which dockets get attached",
      body: "The invoice is built from what's on the job: logbook days, materials and charges, float fees, the lot. Day dockets come from the plant hire [logbook](/features/logbook) or as [master day dockets](/features/logbook/master-day-dockets). If a docket was voided and redone, the new one is emailed to the recipients automatically, with a note that the old one has been voided.\n\nFor more on Xero, see [Xero invoicing from dockets](/integrations/xero/invoicing) and [CivDocs and Xero](/integrations/xero). For QuickBooks, see [CivDocs and QuickBooks](/integrations/quickbooks), and for MYOB, [CivDocs and MYOB](/integrations/myob). For the monthly routine, see [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing).",
    },
  ],
  faqs: [
    {
      question: "Can I send an invoice with dockets attached in Xero?",
      answer: "Yes. CivDocs invoices sync to Xero as a draft, and the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.",
    },
    {
      question: "Are dockets attached to invoices in QuickBooks?",
      answer: "Yes. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.",
    },
    {
      question: "Does MYOB attach the day dockets to the invoice?",
      answer: "No. MYOB doesn't support attaching the dockets. MYOB invoices from CivDocs still land as a draft, and each line shows the docket number in the description.",
    },
    {
      question: "How are the dockets attached?",
      answer: "They're combined into PDFs of about 10 dockets each and attached to the invoice in Xero or QuickBooks.",
    },
    {
      question: "Can the client match an invoice line to a docket?",
      answer: "Yes. Each line shows the docket number in the description, and every docket has its own number that can be searched in the Jobs menu.",
    },
    {
      question: "Do we still need to send the invoice ourselves?",
      answer: "Yes. The invoice lands in Xero, MYOB or QuickBooks as a draft, so you can make changes there, then check it and send it from your accounting software.",
    },
  ],
  cta: {
    h2: "Send invoices with the dockets attached",
    body: "Start a 14 day free trial and send your next invoice to Xero or QuickBooks with the day dockets attached. Or book a call and we'll walk you through it.",
  },
  dateModified: '2027-01-01',
};
