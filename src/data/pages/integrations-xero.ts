import type { ContentPageData } from '@/data/pages/types';

export const integrationsXero: ContentPageData = {
  slug: "xero",
  route: "/integrations/xero",
  title: "CivDocs and Xero: Invoicing, Payroll, Clients and Purchase Orders",
  description: "Connect CivDocs to Xero. Invoices built from day dockets land in Xero as drafts with dockets attached, signed-off site hours land as draft timesheets, and clients and purchase orders sync to Xero.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "Xero" },
  ],
  h1: "CivDocs and Xero: invoices, payroll hours, clients and purchase orders",
  topAnswer: "CivDocs connects to Xero for invoicing and payroll. Invoices built from signed day dockets land in Xero as drafts with the dockets attached, and signed-off hours from the logbook or timesheets land in Xero payroll as draft timesheets. Clients, client onboarding and purchase orders also go through to Xero.",
  audience: "For Australian plant hire companies and civil contractors connecting CivDocs to Xero.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/pages/integrations-xero.webp",
    alt: "CivDocs Xero setup screen showing connection, payroll, sync history and account mappings",
    caption: "Xero setup in CivDocs, with connection, payroll and account mapping.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "invoices-into-xero",
      h2: "Invoices into Xero",
      body: "Invoices are built in CivDocs from what the crew logged: logbook days, materials and charges, float fees, the lot. With Xero connected, pick the contact from your Xero contact list, click Add line item, filter by month, week or day, pick the date range and click Select all. Each line shows the docket number in the description.\n\nClick Create invoice and it syncs to Xero as a draft, so you can make changes there. The day dockets are attached to the invoice, combined into PDFs of about 10 dockets each, which helps when a client questions the hours.\n\n- **Combine line items:** pushes the lines through as a bulk amount of hours instead of line by line.\n- **PO:** the client's PO number is stored on the CivDocs job. With this on, it goes into the PO field on the Xero invoice.\n- **No double billing:** once a logbook day or charge is invoiced, it's marked as invoiced, and CivDocs flags it if something would be billed twice.\n- **Invoice numbering:** change the invoice numbering used for Xero to your own prefix and starting number under Settings > Organisations > Invoice numbering.\n\nCivil contractors can invoice hourly and day-rate work straight from a project the same way. See [construction invoicing from dockets](/features/invoicing).\n\nMore on [Xero invoicing from dockets](/integrations/xero/invoicing).",
      screenshot: {
        src: "/images/device/d-invoice-builder.webp",
        alt: "CivDocs invoice builder showing day docket lines before the invoice syncs to Xero",
        caption: "CivDocs invoice builder showing day docket lines before the invoice syncs to Xero",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "payroll-hours-into-xero",
      h2: "Payroll hours into Xero",
      body: "To connect, press Connect to Xero, then set up payroll.\n\n- **Employee mapping:** once connected you see your full list of payroll employees. Map each CivDocs employee to their Xero employee.\n- **Pay rates:** pick from the dropdown what each person gets paid in Xero, including overtime, and it's saved.\n- **Overtime:** sliders for time and a half and double time, daily or weekly. For example, daily normal time to 8 hours, time and a half from 8 to 10 and double time after 10, or weekly time and a half over 38 hours and double time over 40.\n\nHours come from the plant hire logbook or civil contractor timesheets. Once the supervisor or admin signs off, they push into Xero and land as a draft timesheet for the office to check. CivDocs writes once. If the admin changes it in Xero after that, Xero's version stays.\n\nIf anything goes wrong with the automatic sync, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. See [payroll sync from site hours](/features/payroll).\n\nMore on [site hours into Xero payroll](/integrations/xero/payroll).",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs signed day docket on a phone that is attached to the Xero invoice",
        caption: "CivDocs signed day docket on a phone that is attached to the Xero invoice",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "clients-and-xero",
      h2: "Clients and Xero",
      body: "Clients can sync with Xero clients. You can bring your existing clients across from Xero, or upload a CSV of all your clients. Changes don't sync back and forth: editing a client in one system doesn't update the other.\n\nFor client onboarding, set up a custom template that CivDocs sends to the client by email or SMS. They fill in their own details, the answers are saved on their profile, and when they submit, the client is created in CivDocs and in Xero. The form doesn't collect bank details.",
    },
    {
      id: "purchase-orders-into-xero",
      h2: "Purchase orders into Xero",
      body: "Raise POs in CivDocs against a project cost, a machine or the business. Upload the supplier's PDF quote and CivDocs transcribes it into line items. POs over a set dollar amount need approval before they go out, and when the supplier's invoice comes in, CivDocs matches it against the PO. POs push into Xero. More on [purchase orders pushed into Xero](/integrations/xero/purchase-orders).",
    },
    {
      id: "employees-and-allowances",
      h2: "Employees and allowances",
      body: "New starters can be sent an onboarding template with your own questions, documents to sign, tickets to upload and everything Xero needs, like their TFN and emergency contact. The admin approves it or sends it back with a note, and approval creates the employee in CivDocs and Xero.\n\nAllowances also pull in from Xero, and crew claim them in the logbook or timesheet.",
    },
    {
      id: "leave",
      h2: "Leave",
      body: "Employees apply for leave in CivDocs and a supervisor or admin approves it. Approved leave shows on their timesheet and blocks them from being scheduled, but it isn't pushed into Xero as a leave request, and leave balances aren't shown in CivDocs.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"End of month invoicing takes 20 minutes, not half a day.\"\n>\n> Harry, HLM Earthworks",
    },
    {
      id: "more-on-civdocs-and-xero",
      h2: "More on CivDocs and Xero",
      body: "See all [CivDocs integrations](/integrations), including [MYOB](/integrations/myob) and [QuickBooks](/integrations/quickbooks). For guides, read [Xero integration for civil contractors](/blog/xero-integration-civil-contractors-invoicing-logbooks-job-cost-2026) and [Xero payroll for civil contractors](/blog/xero-payroll-civil-contractors-australia-eba-rates-site-allowances-timesheets-2026). Xero also comes up when comparing CivDocs with other software, for example [CivDocs vs Procore](/compare/civdocs-vs-procore).",
    },
  ],
  faqs: [
    {
      question: "How do we connect CivDocs to Xero payroll?",
      answer: "Press Connect to Xero, then set up payroll. Once connected, map each CivDocs employee to their Xero employee and pick their pay rates, including overtime.",
    },
    {
      question: "Are day dockets attached to invoices in Xero?",
      answer: "Yes. Invoices sync to Xero as a draft, and the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.",
    },
    {
      question: "Does the client's PO number go through to Xero?",
      answer: "Yes. The client's PO number is stored on the CivDocs job. Turn on the PO option when building the invoice and it goes into the PO field on the Xero invoice.",
    },
    {
      question: "What happens if we edit a payroll timesheet in Xero?",
      answer: "CivDocs writes once. If the admin changes the timesheet in Xero after that, Xero's version stays.",
    },
    {
      question: "Can we bring our existing Xero clients into CivDocs?",
      answer: "Yes. Bring your existing clients across from Xero, or upload a CSV of all your clients. Changes don't sync back and forth, so editing a client in one system doesn't update the other.",
    },
    {
      question: "Do purchase orders from CivDocs go into Xero?",
      answer: "Yes. Purchase orders raised in CivDocs push into Xero.",
    },
  ],
  cta: {
    h2: "Connect CivDocs to Xero",
    body: "Start a 14 day free trial and send your first invoice and payroll hours to Xero. Or book a call and we'll walk you through the setup.",
  },
  relatedLinks: [
    {
      href: "/integrations/xero/invoicing",
      title: "Xero invoicing",
      text: "Invoices built from signed day dockets land in Xero as drafts with the dockets attached.",
    },
    {
      href: "/integrations/xero/payroll",
      title: "Xero payroll",
      text: "Signed-off site hours land in Xero payroll as a draft timesheet.",
    },
    {
      href: "/integrations/xero/purchase-orders",
      title: "Purchase orders pushed into Xero",
      text: "Approved CivDocs purchase orders push straight into Xero.",
    },
    {
      href: '/case-studies/elev8-earthworks',
      title: 'Customer story',
      text: 'How Elev8 Earthworks moved off paper docket books into Xero.',
    },
  ],
  dateModified: '2026-12-24',
};
