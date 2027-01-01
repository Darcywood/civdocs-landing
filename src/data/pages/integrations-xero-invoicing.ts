import type { ContentPageData } from '@/data/pages/types';

export const integrationsXeroInvoicing: ContentPageData = {
  slug: "invoicing",
  route: "/integrations/xero/invoicing",
  title: "Xero Invoicing from Dockets: Draft Invoices with Dockets Attached | CivDocs",
  description: "Xero invoicing from dockets. Build the invoice in CivDocs from signed day dockets, pick the date range and Select all, and it lands in Xero as a draft with the dockets attached and the client's PO number.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "Xero", href: "/integrations/xero" },
    { name: "Invoicing" },
  ],
  h1: "Xero invoicing from signed day dockets",
  topAnswer: "CivDocs handles Xero invoicing from dockets. Build the invoice from signed day dockets on the job, pick the contact from your Xero contact list, choose the date range and click Select all. Click Create invoice and it syncs to Xero as a draft, with the day dockets attached and, if you turn the option on, the client's PO number.",
  audience: "For Australian plant hire companies and civil contractors that invoice from day dockets and use Xero.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-invoice-builder.webp",
    alt: "CivDocs Create Invoice screen with day docket lines ready to sync to Xero",
    caption: "CivDocs Create Invoice screen with day docket lines ready to sync to Xero",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-retyping-dockets-into-xero-cost",
      h2: "What retyping dockets into Xero cost",
      body: "Plant hire invoicing used to mean days at the end of the month adding up paper dockets, retyping every line into Xero, charges getting missed, and clients disputing invoices because the dockets weren't attached.\n\nHarry at HLM Earthworks says end of month invoicing now takes 20 minutes, not half a day.",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone, attached to the invoice in Xero",
        caption: "CivDocs signed day docket on a phone, attached to the invoice in Xero",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "building-the-xero-invoice-in-civdocs",
      h2: "Building the Xero invoice in CivDocs",
      body: "Invoices are built in the standard invoice builder, from Side menu > Jobs, the job itself, or the dashboard.\n\n1. Click Create invoice on the job.\n2. Pick the client contact from your Xero contact list.\n3. Click Add line item. It pulls up everything on the job that can be invoiced: logbook days, materials and charges, float fees, the lot.\n4. Filter by month, week or day, or pick a date range, for example the 1st to the 30th, then click Select all.\n5. Turn on Combine line items or PO if you need them.\n6. Click Create invoice. It syncs to Xero as a draft, with the day dockets attached.\n7. Check it and send it from Xero.\n\nEach line shows the docket number in the description. Tax is shown at the bottom, and you can leave that to Xero.",
    },
    {
      id: "what-goes-through-to-xero",
      h2: "What goes through to Xero",
      body: "| Item | In Xero |\n|---|---|\n| Invoice | Lands as a draft, so you can make changes there before sending |\n| Day dockets | Attached to the invoice, combined into PDFs of about 10 dockets each |\n| Client's PO number | Stored on the CivDocs job. With the PO option on, it goes into the PO field on the Xero invoice |\n| Combine line items | Lines pushed through as a bulk amount of hours instead of line by line |\n| Invoice numbering | Your own prefix and starting number, set under Settings > Organisations > Invoice numbering |\n| Contact | Picked from your Xero contact list when building the invoice |",
      screenshot: {
        src: "/images/pages/integrations-xero.webp",
        alt: "CivDocs Xero setup screen showing Connection, Account Mappings, Payroll and Sync History, with cost categories mapped",
        caption: "Xero setup in CivDocs, with connection, mappings and sync history.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "no-double-billing",
      h2: "No double billing",
      body: "Once a logbook day or charge is invoiced, it's marked as invoiced, and the job shows what's still left to invoice. If you do need to bill something twice, CivDocs flags it.",
    },
    {
      id: "more-on-invoicing-and-xero",
      h2: "More on invoicing and Xero",
      body: "More on attachments in [day dockets attached to the invoice](/features/invoicing/dockets-attached). For the monthly routine, see [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing) and [construction invoicing from dockets](/features/invoicing). For everything that moves between CivDocs and Xero, see [CivDocs and Xero](/integrations/xero), or read [Xero integration for civil contractors](/blog/xero-integration-civil-contractors-invoicing-logbooks-job-cost-2026).",
    },
  ],
  faqs: [
    {
      question: "Can CivDocs create Xero invoices from day dockets?",
      answer: "Yes. Build the invoice from the job with Add line item, pick the date range and click Select all. Click Create invoice and it syncs to Xero as a draft.",
    },
    {
      question: "Are the day dockets attached to the Xero invoice?",
      answer: "Yes. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.",
    },
    {
      question: "Does the client's PO number go into Xero?",
      answer: "Yes. The client's PO number is stored on the CivDocs job. Turn on the PO option when building the invoice and it goes into the PO field on the Xero invoice.",
    },
    {
      question: "Do invoices go straight to the client from CivDocs?",
      answer: "No. The invoice lands in Xero as a draft, so you can make changes there, then check it and send it from Xero.",
    },
    {
      question: "Can we use our own invoice numbers in Xero?",
      answer: "Yes. Change the invoice numbering used for Xero to your own prefix and starting number under Settings > Organisations > Invoice numbering.",
    },
    {
      question: "Can invoice lines go through as one bulk amount?",
      answer: "Yes. Turn on Combine line items and the lines are pushed through as a bulk amount of hours instead of line by line.",
    },
  ],
  cta: {
    h2: "Send your next invoice to Xero with the dockets attached",
    body: "Start a 14 day free trial and build a Xero invoice from signed day dockets. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/case-studies/hlm-earthworks',
      title: 'Customer story',
      text: 'How HLM Earthworks does end-of-month invoicing in 20 minutes.',
    },
    {
      href: '/integrations/myob/invoicing',
      title: 'MYOB invoicing from dockets',
      text: 'Push signed civil and plant hire dockets into MYOB draft invoices.',
    },
    {
      href: '/integrations/quickbooks/invoicing',
      title: 'QuickBooks invoicing from dockets',
      text: 'Push signed construction and plant hire dockets into QuickBooks draft invoices with combined docket PDFs.',
    },
  ],
  dateModified: '2026-12-24',
};
