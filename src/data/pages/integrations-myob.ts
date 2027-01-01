import type { ContentPageData } from '@/data/pages/types';

export const integrationsMyob: ContentPageData = {
  slug: "myob",
  route: "/integrations/myob",
  title: "MYOB Construction Software Integration: Invoicing and Payroll | CivDocs",
  description: "CivDocs connects to MYOB for invoicing and payroll. Invoices built from day dockets land in MYOB as drafts, and signed-off site hours land in MYOB payroll as draft timesheets. Clients can be created in MYOB too.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "MYOB" },
  ],
  h1: "MYOB construction software integration for invoicing and payroll",
  topAnswer: "CivDocs connects to MYOB for invoicing and payroll. Invoices built from day dockets on a job land in MYOB as drafts, and signed-off hours from the logbook or timesheets land in MYOB payroll as draft timesheets. Clients can sync with MYOB, and new clients from the onboarding form are created there. MYOB doesn't attach day dockets to invoices.",
  audience: "For Australian civil contractors, plant hire companies and quarries that run their accounts in MYOB.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-myob-settings.webp",
    alt: "CivDocs MYOB setup screen showing the connection and mappings",
    caption: "CivDocs MYOB setup screen showing the connection and mappings",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-civdocs-does-with-myob",
      h2: "What CivDocs does with MYOB",
      body: "CivDocs connects to MYOB for invoicing and payroll. Here's how that compares with Xero and QuickBooks.\n\n| | Xero | MYOB | QuickBooks |\n|---|---|---|---|\n| Invoices from CivDocs land as a draft | Yes | Yes | Yes |\n| Day dockets attached to the invoice | Yes | No, MYOB doesn't support it | Yes |\n| Signed-off hours land in payroll as a draft timesheet | Yes | Yes | Yes |\n| Clients sync, and client onboarding creates the client | Yes | Yes | Yes |\n| Manual payroll sync button in the logbook overview | Yes | Yes | Yes |\n| Client's PO number pushed into the PO field | Yes | Only confirmed for Xero | Only confirmed for Xero |",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone that feeds the invoice synced to MYOB",
        caption: "CivDocs signed day docket on a phone that feeds the invoice synced to MYOB",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "invoices-into-myob",
      h2: "Invoices into MYOB",
      body: "Invoices are built in CivDocs from what's on the job: logbook days, materials and charges, float fees, the lot. With MYOB connected, pick the contact from your accounting software's contact list, click Add line item, pick the date range and click Select all.\n\nClick Create invoice and it syncs to MYOB as a draft, so you can make changes there, then check it and send it from MYOB. Each line shows the docket number in the description.\n\nMYOB doesn't support attaching the day dockets to the invoice. Xero and QuickBooks do. See [day dockets attached to the invoice](/features/invoicing/dockets-attached). You can set your own invoice prefix and starting number for MYOB under Settings > Organisations > Invoice numbering.\n\nMore on the invoice builder in [construction invoicing from dockets](/features/invoicing) and [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing).",
      screenshot: {
        src: "/images/device/d-invoice-builder.webp",
        alt: "CivDocs invoice builder showing day docket lines before the invoice syncs to MYOB",
        caption: "CivDocs invoice builder showing day docket lines before the invoice syncs to MYOB",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "payroll-hours-into-myob",
      h2: "Payroll hours into MYOB",
      body: "Whatever hours get put into CivDocs can be pushed into MYOB payroll, and MYOB payroll is live. Hours come from the plant hire logbook or civil contractor timesheets. Once the supervisor or admin signs off, they push into payroll and land as a draft timesheet for the office to check.\n\nIf anything goes wrong with the automatic sync, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB. See [payroll sync from site hours](/features/payroll).\n\nMore on [site hours into MYOB payroll](/integrations/myob/payroll).",
    },
    {
      id: "clients-and-myob",
      h2: "Clients and MYOB",
      body: "Clients can sync with Xero, MYOB and QuickBooks clients. Changes don't sync back and forth: editing a client in one system doesn't update the other.\n\nFor a new client, set up a custom onboarding template that CivDocs sends to the client. They fill in their details, and when they submit, the client is created in CivDocs and also in Xero, QuickBooks or MYOB.",
    },
    {
      id: "quarries-using-myob",
      h2: "Quarries using MYOB",
      body: "Quarries can invoice each client from all the loads put in for the month. Click Create invoice and it pushes the invoice straight into MYOB, Xero or QuickBooks for that client, with fuel levies and other charges added if needed.",
    },
    {
      id: "other-integrations",
      h2: "Other integrations",
      body: "See [all CivDocs integrations](/integrations), [CivDocs and Xero](/integrations/xero) and [CivDocs and QuickBooks](/integrations/quickbooks). For draft invoices built from signed dockets, see [MYOB invoicing from dockets](/integrations/myob/invoicing).",
    },
  ],
  faqs: [
    {
      question: "Does CivDocs connect to MYOB?",
      answer: "Yes. CivDocs connects to MYOB for invoicing and payroll. Invoices land in MYOB as drafts, and signed-off hours land in MYOB payroll as draft timesheets.",
    },
    {
      question: "Are day dockets attached to invoices in MYOB?",
      answer: "No. MYOB doesn't support attaching the dockets. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.",
    },
    {
      question: "Do MYOB invoices from CivDocs go straight to the client?",
      answer: "No. The invoice syncs to MYOB as a draft, so you can make changes there, then check it and send it from MYOB.",
    },
    {
      question: "Can admins resend hours to MYOB payroll?",
      answer: "Yes. If anything goes wrong with the automatic sync, an admin can scroll to the bottom of the employee's logbook in the logbook overview and click the sync button. This works for Xero, QuickBooks and MYOB.",
    },
    {
      question: "Are new clients created in MYOB?",
      answer: "Yes. When a client submits the client onboarding form, the client is created in CivDocs and also in Xero, QuickBooks or MYOB.",
    },
    {
      question: "Can we use our own invoice numbers in MYOB?",
      answer: "Yes. Change the invoice numbering used for Xero, QuickBooks and MYOB to your own prefix and starting number under Settings > Organisations > Invoice numbering.",
    },
  ],
  cta: {
    h2: "Keep MYOB and stop retyping dockets",
    body: "Start a 14 day free trial and send your first invoice and payroll hours to MYOB. Or book a call and we'll walk you through the setup.",
  },
  dateModified: '2026-12-24',
};
