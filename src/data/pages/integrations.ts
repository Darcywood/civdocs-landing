import type { ContentPageData } from '@/data/pages/types';

export const integrations: ContentPageData = {
  slug: "integrations",
  route: "/integrations",
  title: "CivDocs Integrations: Xero, MYOB and QuickBooks | CivDocs",
  description: "CivDocs connects to Xero, MYOB and QuickBooks for invoicing and payroll. Invoices land as drafts, signed-off site hours land as draft timesheets, and clients sync across from your accounting software.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations" },
  ],
  h1: "CivDocs integrations with Xero, MYOB and QuickBooks",
  topAnswer: "CivDocs connects to Xero, MYOB and QuickBooks, so invoices built from day dockets land in your accounting software as drafts and signed-off hours from site land in payroll as draft timesheets. Clients can be brought across from your accounting software, and purchase orders push into Xero.",
  audience: "For Australian plant hire companies and civil contractors connecting CivDocs to Xero, MYOB or QuickBooks.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-integrations.webp",
    alt: "CivDocs Integrations screen showing Xero, MYOB and QuickBooks connection options",
    caption: "CivDocs Integrations screen showing Xero, MYOB and QuickBooks connection options",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-connects-to-civdocs",
      h2: "What connects to CivDocs",
      body: "CivDocs connects to:\n\n| Integration | What it does with CivDocs |\n|---|---|\n| Xero | Invoicing and payroll |\n| QuickBooks AU | Payroll, plus machine invoice items |\n| MYOB | Invoicing and payroll |\n| Stripe, Twilio SMS, Google Maps | Also listed as connected services |\n\nThe rest of this page covers what actually moves between CivDocs and your accounting software.",
      screenshot: {
        src: "/images/device/d-invoice-builder.webp",
        alt: "CivDocs Create Invoice screen building an invoice that syncs to accounting software as a draft",
        caption: "CivDocs Create Invoice screen building an invoice that syncs to accounting software as a draft",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "invoicing",
      h2: "Invoicing",
      body: "Invoices are built in CivDocs from signed day dockets, materials, charges and float fees. With Xero, MYOB or QuickBooks connected, pick the client contact from your accounting software's contact list. Click Create invoice and it syncs to Xero, MYOB or QuickBooks as a draft, so you can make changes there before sending.\n\n- **Dockets attached:** for Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support this.\n- **PO number:** the client's PO number is stored on the CivDocs job, and with the PO option on it goes into the PO field on the Xero invoice.\n- **Combine line items:** pushes the lines through as a bulk amount of hours instead of line by line.\n- **Invoice numbering:** set your own prefix and starting number for Xero, QuickBooks and MYOB under Settings > Organisations > Invoice numbering.\n- **Civil projects:** civil contractors can invoice hourly and day-rate work straight from a project, with the same draft in Xero, MYOB or QuickBooks.\n\nSee [construction invoicing from dockets](/features/invoicing).",
    },
    {
      id: "payroll",
      h2: "Payroll",
      body: "Whatever hours get put into CivDocs can be pushed into Xero, MYOB or QuickBooks payroll, and all three are live. Hours come from the plant hire logbook or civil contractor timesheets. Once the supervisor or admin signs off, they push into payroll and land as a draft timesheet for the office to check. CivDocs writes once. If the admin changes it in Xero after that, Xero's version stays.\n\n- **Xero:** press Connect to Xero, then set up payroll.\n- **QuickBooks:** uses an API key from the QuickBooks payroll side (Employment Hero).\n- **Employee mapping and pay rates:** map each CivDocs employee to their payroll employee and pick their pay rates, including overtime.\n- **Overtime:** set daily or weekly rules with sliders for time and a half and double time.\n\nApproved leave isn't pushed into Xero, MYOB or QuickBooks as a leave request. See [payroll sync from site hours](/features/payroll).",
      screenshot: {
        src: "/images/device/m-timesheet-week.webp",
        alt: "CivDocs weekly timesheet on a phone, the source of hours sent to payroll",
        caption: "CivDocs weekly timesheet on a phone, the source of hours sent to payroll",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "clients",
      h2: "Clients",
      body: "Clients can sync with Xero, MYOB and QuickBooks clients. You can bring your existing clients across from Xero, or upload a CSV of all your clients. Changes don't sync back and forth: editing a client in one system doesn't update the other.\n\nFor a new client, you can set up a custom onboarding template that CivDocs sends to the client. They fill in their details, and when they submit, the client is created in CivDocs and also in Xero, QuickBooks or MYOB. The form doesn't collect bank details.",
    },
    {
      id: "purchase-orders",
      h2: "Purchase orders",
      body: "CivDocs has a PO system built in. Raise POs against a project cost, a machine (for example a new bucket) or the business (uniforms, PPE). Upload the supplier's PDF quote and it's transcribed into line items. POs over a set amount need approval, supplier invoices are matched against the PO, and POs push into Xero.",
    },
    {
      id: "employees-and-allowances",
      h2: "Employees and allowances",
      body: "Employee onboarding can create the employee in CivDocs and Xero, and allowances also pull in from Xero.\n\n- **Employee onboarding:** new starters fill in an onboarding template with everything Xero needs, like their TFN and emergency contact. The admin approves it or sends it back with a note, and approval creates the employee in CivDocs and Xero. QuickBooks and MYOB are coming for employee onboarding.\n- **Allowances:** allowances also pull in from Xero.",
    },
    {
      id: "sms-and-maps",
      h2: "SMS and maps",
      body: "CivDocs uses SMS for sign-off, scheduling and quarry dockets, and Google Maps for float distances.\n\n- **SMS:** supervisor sign-off can be sent by SMS or email, Scheduling sends the crew an SMS with the site, a map pin, the supervisor's number and the site contact, and quarry customers get their docket by email and SMS. You can see your SMS limit and top up in Settings > Organisations.\n- **Maps:** float fees use a Google Maps distance lookup to work out the driving distance between the two job pins, so floats can be priced on the fly.",
    },
    {
      id: "integration-pages",
      h2: "Integration pages",
      body: "- [CivDocs and Xero](/integrations/xero): invoices with dockets attached, payroll, clients, purchase orders and invoice numbering.\n- [CivDocs and MYOB](/integrations/myob): invoices and payroll hours into MYOB as drafts. MYOB doesn't support attaching day dockets to invoices.\n- [CivDocs and QuickBooks](/integrations/quickbooks): payroll, plus invoices with day dockets attached.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"End of month invoicing takes 20 minutes, not half a day.\"\n>\n> Harry, HLM Earthworks",
    },
    {
      id: "guides",
      h2: "Guides",
      body: "For more detail on how CivDocs works with Xero, read [Xero integration for civil contractors](/blog/xero-integration-civil-contractors-invoicing-logbooks-job-cost-2026) and [Xero payroll for civil contractors](/blog/xero-payroll-civil-contractors-australia-eba-rates-site-allowances-timesheets-2026).",
    },
  ],
  faqs: [
    {
      question: "Which accounting software does CivDocs integrate with?",
      answer: "CivDocs connects to Xero, MYOB and QuickBooks for invoicing and payroll. Invoices land as drafts, and signed-off hours land in payroll as draft timesheets.",
    },
    {
      question: "Does CivDocs attach day dockets to invoices in all three?",
      answer: "No. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support attaching the dockets.",
    },
    {
      question: "Do changes to clients sync both ways?",
      answer: "No. Clients can be brought across from Xero, MYOB or QuickBooks, but changes don't sync back and forth. Editing a client in one system doesn't update the other.",
    },
    {
      question: "Do purchase orders sync to our accounting software?",
      answer: "Purchase orders push into Xero.",
    },
    {
      question: "Does approved leave go to payroll through the integration?",
      answer: "No. Approved leave shows on the employee's timesheet in CivDocs and blocks them from being scheduled, but it isn't pushed into Xero, MYOB or QuickBooks as a leave request.",
    },
  ],
  cta: {
    h2: "Keep your accounting software and stop retyping",
    body: "Start a 14 day free trial and connect Xero, MYOB or QuickBooks. Or book a call and we'll show you what syncs.",
  },
  dateModified: '2026-12-24',
};
