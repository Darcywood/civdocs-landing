import type { ContentPageData } from '@/data/pages/types';

export const integrationsQuickbooks: ContentPageData = {
  slug: "quickbooks",
  route: "/integrations/quickbooks",
  title: "QuickBooks Construction Software Integration: Invoicing and Payroll | CivDocs",
  description: "CivDocs connects to QuickBooks AU for payroll and invoicing. Signed-off site hours land in QuickBooks payroll as draft timesheets, and invoices from day dockets land as drafts with the dockets attached.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "QuickBooks" },
  ],
  h1: "QuickBooks construction software integration for payroll and invoicing",
  topAnswer: "CivDocs connects to QuickBooks AU for payroll, plus machine invoice items. Signed-off hours from the plant hire logbook or civil contractor timesheets land in QuickBooks payroll as a draft timesheet, and invoices built from day dockets land in QuickBooks as a draft with the day dockets attached. QuickBooks payroll connects using an API key from Employment Hero.",
  audience: "For Australian civil contractors and plant hire companies that run payroll and invoicing in QuickBooks.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/pages/integrations.webp",
    alt: "CivDocs Integrations settings showing Xero connected, with Connection, Account Mappings, Payroll and Sync History tiles",
    caption: "CivDocs Integrations settings, where accounting connections are managed.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "what-civdocs-does-with-quickbooks",
      h2: "What CivDocs does with QuickBooks",
      body: "CivDocs connects to QuickBooks AU for payroll, plus machine invoice items.\n\n| | Xero | QuickBooks | MYOB |\n|---|---|---|---|\n| Signed-off hours land in payroll as a draft timesheet | Yes | Yes | Yes |\n| Invoices from CivDocs land as a draft | Yes | Yes | Yes |\n| Day dockets attached to the invoice | Yes | Yes | No, MYOB doesn't support it |\n| Clients sync, and client onboarding creates the client | Yes | Yes | Yes |\n| Manual payroll sync button in the logbook overview | Yes | Yes | Yes |",
      screenshot: {
        src: "/images/device/m-timesheet-week.webp",
        alt: "CivDocs weekly timesheet on a phone with the hours that sync to QuickBooks payroll",
        caption: "CivDocs weekly timesheet on a phone with the hours that sync to QuickBooks payroll",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "payroll-hours-into-quickbooks",
      h2: "Payroll hours into QuickBooks",
      body: "QuickBooks payroll is live. To connect payroll, CivDocs uses an API key from the QuickBooks payroll side (Employment Hero) to sync CivDocs payroll with QuickBooks payroll.\n\nHours come from the plant hire logbook or civil contractor timesheets. Once the supervisor signs off, the hours are sent to Xero or QuickBooks payroll. There's also a setting to send hours through even without a sign-off. They land as a draft timesheet for the office to check.\n\nIf anything goes wrong with the automatic sync, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.\n\nApproved leave isn't pushed into payroll as a leave request. See [payroll sync from site hours](/features/payroll) and [supervisor sign-off](/features/logbook/supervisor-sign-off).\n\nMore on [site hours into QuickBooks payroll](/integrations/quickbooks/payroll).",
      screenshot: {
        src: "/images/device/d-payroll-weekly.webp",
        alt: "CivDocs weekly timesheet showing hours by project ready to sync to QuickBooks payroll",
        caption: "CivDocs weekly timesheet showing hours by project ready to sync to QuickBooks payroll",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "invoices-into-quickbooks",
      h2: "Invoices into QuickBooks",
      body: "Invoices are built in CivDocs from what's on the job: logbook days, materials and charges, float fees, the lot. With QuickBooks connected, pick the contact from your accounting software's contact list, click Add line item, pick the date range and click Select all.\n\nClick Create invoice and it syncs to QuickBooks as a draft, so you can make changes there. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. You can set your own invoice prefix and starting number for QuickBooks under Settings > Organisations > Invoice numbering.\n\nSee [day dockets attached to the invoice](/features/invoicing/dockets-attached) and [construction invoicing from dockets](/features/invoicing).",
    },
    {
      id: "clients-and-quickbooks",
      h2: "Clients and QuickBooks",
      body: "Clients can sync with Xero, MYOB and QuickBooks clients. Changes don't sync back and forth: editing a client in one system doesn't update the other.\n\nFor a new client, set up a custom onboarding template that CivDocs sends to the client. They fill in their details, and when they submit, the client is created in CivDocs and also in Xero, QuickBooks or MYOB.",
    },
    {
      id: "other-integrations",
      h2: "Other integrations",
      body: "See [all CivDocs integrations](/integrations), [CivDocs and Xero](/integrations/xero), [site hours into Xero payroll](/integrations/xero/payroll) and [CivDocs and MYOB](/integrations/myob). For draft invoices built from signed dockets, see [QuickBooks invoicing from dockets](/integrations/quickbooks/invoicing).",
    },
  ],
  faqs: [
    {
      question: "Does CivDocs connect to QuickBooks?",
      answer: "Yes. CivDocs connects to QuickBooks AU for payroll, plus machine invoice items. Signed-off hours land in QuickBooks payroll as a draft timesheet, and invoices from CivDocs land in QuickBooks as a draft.",
    },
    {
      question: "How does CivDocs connect to QuickBooks payroll?",
      answer: "QuickBooks uses an API key from the QuickBooks payroll side (Employment Hero) to sync CivDocs payroll with QuickBooks payroll.",
    },
    {
      question: "Are day dockets attached to invoices in QuickBooks?",
      answer: "Yes. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each.",
    },
    {
      question: "Do logbook hours go to QuickBooks payroll after sign-off?",
      answer: "Yes. Once the supervisor signs off, the hours are sent to Xero or QuickBooks payroll. There's also a setting to send hours through even without a sign-off.",
    },
    {
      question: "Are new clients created in QuickBooks?",
      answer: "Yes. When a client submits the client onboarding form, the client is created in CivDocs and also in Xero, QuickBooks or MYOB.",
    },
    {
      question: "Can we use our own invoice numbers in QuickBooks?",
      answer: "Yes. Change the invoice numbering used for Xero, QuickBooks and MYOB to your own prefix and starting number under Settings > Organisations > Invoice numbering.",
    },
  ],
  cta: {
    h2: "Keep QuickBooks and stop retyping site hours",
    body: "Start a 14 day free trial and send your crew's signed-off hours and invoices to QuickBooks. Or book a call and we'll walk you through the setup.",
  },
  relatedLinks: [
    {
      href: "/integrations/quickbooks/invoicing",
      title: "QuickBooks invoicing from dockets",
      text: "Push signed construction and plant hire dockets into QuickBooks draft invoices with combined docket PDFs.",
    },
  ],
  dateModified: '2026-12-24',
};
