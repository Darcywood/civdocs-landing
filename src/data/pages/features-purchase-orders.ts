import type { ContentPageData } from '@/data/pages/types';

export const featuresPurchaseOrders: ContentPageData = {
  slug: "purchase-orders",
  route: "/features/purchase-orders",
  title: "Construction Purchase Order Software for Projects and Machines | CivDocs",
  description: "Raise POs against a project cost, a machine or the business in CivDocs. Upload the supplier's PDF quote and it fills in the line items, POs over a set amount need approval, and POs push into Xero.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Purchase orders" },
  ],
  h1: "Construction purchase orders, so you know where every dollar's going",
  topAnswer: "CivDocs purchase orders replace the carbon-copy PO book. Raise a PO against a project cost, a machine or the business, and upload the supplier's PDF quote so the line items fill in automatically. POs over a set dollar amount need approval, supplier invoices are matched against the PO, and POs push into Xero.",
  audience: "For owners, admins and project managers at civil contractors and plant hire companies who order from suppliers and subbies.",
  proof: {
    text: "\"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.\"",
    attribution: "Riley, RMF Concreting",
  },
  screenshot: {
    src: "/images/device/d-purchase-orders-list.webp",
    alt: "CivDocs Purchase Orders list showing POs for projects, machines and the business with their status",
    caption: "CivDocs Purchase Orders list showing POs for projects, machines and the business with their status",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "the-carbon-copy-po-book",
      h2: "The carbon-copy PO book",
      body: "Purchase orders in CivDocs replace:\n\n- A carbon-copy PO book.\n- The boss ordering over the phone with no record.\n- Supplier invoices turning up that nobody could match to a job.\n- Bleeding money everywhere, because nobody knew what costs were coming from where.\n- No way to control spending on a project.",
    },
    {
      id: "three-kinds-of-po",
      h2: "Three kinds of PO",
      body: "CivDocs has a normal PO system built in.\n\n| PO type | What it's for | Assigned to |\n|---|---|---|\n| Job and project POs | Suppliers and subbies | A project cost |\n| Machine POs | For example a new bucket | Linked straight to a machine |\n| General business POs | Things like uniforms and PPE | The business |",
    },
    {
      id: "raising-a-po-from-a-supplier-quote",
      h2: "Raising a PO from a supplier quote",
      body: "1. Create a new PO.\n2. Choose what it's for: a project cost, a machine, or a general business purchase.\n3. Upload the supplier's PDF quote. The line items fill in automatically. Check them.\n4. If it's over the approval limit, it goes to the approver first.\n5. Send the PO. It pushes into Xero.\n\nCivDocs fills in the line items from the uploaded PDF quote automatically. More on [turning a supplier PDF quote into PO line items](/features/purchase-orders/quote-to-po). Saved suppliers live under Accounts > Companies, see [suppliers and companies directory](/features/suppliers).",
      screenshot: {
        src: "/images/device/d-purchase-order-from-quote.webp",
        alt: "CivDocs new purchase order with line items filled in from an uploaded supplier PDF quote",
        caption: "CivDocs new purchase order with line items filled in from an uploaded supplier PDF quote",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "approvals",
      h2: "Approvals",
      body: "POs over a set dollar amount need approval before they go out. That gives you a way to control spending on a project before the money is committed.",
    },
    {
      id: "when-the-supplier-invoice-arrives",
      h2: "When the supplier invoice arrives",
      body: "1. Upload or drop in the supplier's invoice.\n2. CivDocs matches it against the PO. Check any differences before approving it.\n\nSupplier invoices that nobody could match to a job are matched against the PO instead.",
      screenshot: {
        src: "/images/device/d-po-invoice-match.webp",
        alt: "CivDocs purchase order with the supplier invoice matched against it",
        caption: "CivDocs purchase order with the supplier invoice matched against it",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "purchase-orders-and-xero",
      h2: "Purchase orders and Xero",
      body: "POs push into Xero. See [Xero integration](/integrations/xero) and [integrations](/integrations) for the other accounting connections in CivDocs. Whether POs push into MYOB and QuickBooks is still being checked, so this page only says Xero.",
    },
    {
      id: "purchase-orders-for-civil-and-plant-hire-businesses",
      h2: "Purchase orders for civil and plant hire businesses",
      body: "POs raised against a project cost sit with the rest of the project's costs, see [job cost tracking](/civil-contractors/job-cost-tracking) for [civil contractors](/civil-contractors). Machine POs, like a new bucket, are linked straight to the machine in [plant and equipment](/features/plant-and-equipment), used by [plant hire companies](/plant-hire). Supplier invoices from quarries can also be checked against site dockets, see [truck tracking](/features/truck-tracking).",
    },
  ],
  faqs: [
    {
      question: "What can a purchase order be assigned to in CivDocs?",
      answer: "A project cost, a machine, or the business. Job and project POs are for suppliers and subbies, machine POs are linked straight to a machine, and general business POs cover things like uniforms and PPE.",
    },
    {
      question: "Can I upload a supplier quote to a PO?",
      answer: "Yes. Upload the supplier's PDF quote and CivDocs transcribes it into line items for the PO automatically. Check them.",
    },
    {
      question: "Do purchase orders need approval?",
      answer: "POs over a set dollar amount need approval before they go out.",
    },
    {
      question: "How are supplier invoices matched to POs?",
      answer: "Upload or drop in the supplier's invoice. CivDocs matches it against the PO, and you check any differences before approving it.",
    },
    {
      question: "Do purchase orders push into Xero?",
      answer: "Yes. POs push into Xero.",
    },
    {
      question: "Can I send requests for quote to suppliers from CivDocs?",
      answer: "Not yet. Sending requests for quote to suppliers from CivDocs isn't built yet.",
    },
  ],
  cta: {
    h2: "Know where every dollar's going before the invoice lands",
    body: "Start a 14 day free trial and raise a PO from a supplier quote in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/purchase-orders/quote-to-po",
      title: "Turn a supplier PDF quote into PO line items",
      text: "Upload a supplier's PDF quote and CivDocs transcribes it into purchase order line items.",
    },
    {
      href: "/features/suppliers",
      title: "Suppliers and companies directory",
      text: "Store supplier ABNs, materials and supplies under Accounts > Companies.",
    },
    {
      href: "/best/construction-purchase-order-software-australia",
      title: "Best construction purchase order software Australia",
      text: "Compare purchase order software for Australian civil contractors.",
    },
  ],
  dateModified: '2026-12-24',
};
