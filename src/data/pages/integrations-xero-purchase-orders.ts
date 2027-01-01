import type { ContentPageData } from '@/data/pages/types';

export const integrationsXeroPurchaseOrders: ContentPageData = {
  slug: "purchase-orders",
  route: "/integrations/xero/purchase-orders",
  title: "Xero Purchase Orders Integration for Civil & Plant Hire | CivDocs",
  description: "Raise project, machine or business purchase orders in CivDocs from supplier PDF quotes, apply approval limits, push straight into Xero and match supplier invoices against the PO.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "Xero", href: "/integrations/xero" },
    { name: "Purchase Orders" },
  ],
  h1: "Xero purchase orders for civil contractors and plant hire fleets",
  topAnswer: "CivDocs lets you raise purchase orders for project costs, individual machines or general business expenses, populate line items automatically from a supplier's PDF quote, enforce dollar approval limits and push the PO straight into Xero. When the supplier's invoice turns up, CivDocs matches it against the PO so the office catches overcharges before paying.",
  audience: "For civil offices, project managers and bookkeepers running Xero who want site purchase orders synced straight to accounts without double entry.",
  proof: {
    text: "Confirmed Xero purchase order sync: raise POs from supplier PDF quotes with approval limits in CivDocs and push straight into Xero.",
  },
  screenshot: {
    src: "/images/device/d-purchase-orders-list.webp",
    alt: "CivDocs Purchase Orders list showing POs that push into Xero",
    caption: "CivDocs Purchase Orders list showing POs that push into Xero",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "double-entry-po-problem",
      h2: "Why typing site POs into Xero twice creates cost blowouts",
      body: "In most civil businesses, either supervisors order materials over the phone with no PO at all, or someone writes a PO on site and the bookkeeper has to retype every line into Xero later. By the time the supplier invoice lands, nobody remembers which job or machine the order belonged to.",
    },
    {
      id: "what-syncs-to-xero",
      h2: "How CivDocs Purchase Orders work with Xero",
      body: "| Step | What happens between CivDocs and Xero |\n|---|---|\n| Assign the cost | Tag each PO to a **project cost** (suppliers and subbies), a **machine** (such as a new bucket) or a **general business purchase** (uniforms, PPE) |\n| Quote-to-PO transcription | Upload the supplier's PDF quote and CivDocs transcribes it into PO line items automatically for you to check |\n| Approval threshold | POs above your set dollar limit go to an approver before they are sent |\n| Push into Xero | Once approved and sent, the purchase order pushes straight into **Xero** |\n| Invoice matching | When the supplier's invoice arrives, drop it into CivDocs to match it against the PO and catch any differences before approving |\n| Suppliers note | Suppliers are added in CivDocs under **Accounts > Companies > Suppliers** (manual entry, CSV import or scanning a quote); suppliers do not sync from Xero |",
      screenshot: {
        src: "/images/device/d-purchase-order-from-quote.webp",
        alt: "CivDocs purchase order with line items filled in from a supplier PDF quote",
        caption: "CivDocs purchase order with line items filled in from a supplier PDF quote",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "xero-only-confirmation",
      h2: "Accounting software availability for Purchase Orders",
      body: "Purchase order pushing is currently confirmed for **Xero**. If you run CivDocs with Xero, you can also sync [draft invoices with attached day dockets](/integrations/xero/invoicing), [signed-off payroll timesheets](/integrations/xero/payroll) and [approved employee onboarding](/features/employees-and-onboarding/employee-onboarding).\n\nFor the full PO workflow including PDF quote transcription, see [Purchase Orders](/features/purchase-orders) and [Quote to PO](/features/purchase-orders/quote-to-po).",
    },
  ],
  faqs: [
    {
      question: "Do CivDocs purchase orders push into Xero automatically?",
      answer: "Yes. Once a purchase order is created and approved (if over your approval limit), sending the PO pushes it into Xero.",
    },
    {
      question: "Do our suppliers sync across from Xero into CivDocs?",
      answer: "No. Suppliers do not sync from Xero. You add suppliers inside CivDocs under Accounts > Companies > Suppliers manually, by CSV import or by scanning a supplier quote.",
    },
    {
      question: "Can we still match supplier invoices against the PO in CivDocs?",
      answer: "Yes. When a supplier's invoice arrives, CivDocs matches it against the original purchase order so you can spot any differences before approving.",
    },
    {
      question: "Does purchase order sync work with MYOB or QuickBooks?",
      answer: "Purchase order sync is confirmed for Xero only at this stage. Check the Xero, MYOB and QuickBooks integration pages for what each accounting connection supports.",
    },
  ],
  cta: {
    h2: "Connect your site purchase orders straight to Xero",
    body: "Start a free trial or book a walkthrough to see CivDocs Purchase Orders, PDF quote transcription and Xero sync in action.",
  },
  relatedLinks: [
    {
      href: "/integrations/xero",
      title: "Xero integration hub",
      text: "Overview of CivDocs invoicing, payroll, onboarding and PO sync with Xero.",
    },
    {
      href: "/features/purchase-orders",
      title: "Purchase Orders hub",
      text: "Raise project, machine and business POs with approval limits.",
    },
    {
      href: "/features/purchase-orders/quote-to-po",
      title: "Quote to PO",
      text: "Transcribe supplier PDF quotes straight into PO line items.",
    },
    {
      href: "/features/suppliers",
      title: "Suppliers",
      text: "Manage supplier ABNs, materials and CSV imports in CivDocs.",
    },
    {
      href: "/best/construction-purchase-order-software-australia",
      title: "Best construction purchase order software Australia",
      text: "Compare purchase order software for Australian civil contractors.",
    },
  ],
  dateModified: "2026-12-26",
};
