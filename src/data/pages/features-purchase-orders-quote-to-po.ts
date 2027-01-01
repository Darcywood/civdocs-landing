import type { ContentPageData } from '@/data/pages/types';

export const featuresPurchaseOrdersQuoteToPo: ContentPageData = {
  slug: "quote-to-po",
  route: "/features/purchase-orders/quote-to-po",
  title: "Turn a Supplier PDF Quote into a Purchase Order | CivDocs",
  description: "Upload a supplier's PDF quote in CivDocs and transcribe it into PO line items automatically. Assign to a project cost, machine or business, apply approval limits and push to Xero.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Purchase orders", href: "/features/purchase-orders" },
    { name: "Quote to PO" },
  ],
  h1: "Turn a supplier PDF quote straight into purchase order line items",
  topAnswer: "In CivDocs Purchase Orders, you upload a supplier's PDF quote and CivDocs transcribes it into line items for the purchase order automatically. Assign the PO to a project cost, a specific machine or a general business expense, route any PO over your dollar limit through approval, push it into Xero and match the supplier's invoice against it when it arrives.",
  audience: "For civil project managers, estimators, mechanics and admins tired of retyping supplier quotes line by line into carbon-copy PO books or spreadsheets.",
  proof: {
    text: "Drop in a supplier PDF quote to populate PO line items automatically, assign costs to a project, machine or the business, and match the invoice when it lands.",
  },
  screenshot: {
    src: "/images/device/d-purchase-order-from-quote.webp",
    alt: "CivDocs purchase order with line items transcribed from a supplier PDF quote",
    caption: "CivDocs purchase order with line items transcribed from a supplier PDF quote",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "phone-orders-and-po-books",
      h2: "Why phone orders and carbon-copy PO books bleed project margin",
      body: "When supervisors order materials over the phone or scribble into a carbon-copy PO book, supplier invoices turn up three weeks later and nobody can match them to a job or verify the quoted rate. Costs slip through untracked and the project budget takes a hit before anyone sees it.",
    },
    {
      id: "quote-to-po-breakdown",
      h2: "How PDF quote-to-PO works from quote upload to invoice match",
      body: "| Step | What happens in CivDocs |\n|---|---|\n| 1. Choose what the PO is for | Assign the PO to a **job or project cost** (suppliers and subbies), a **specific machine** (such as a new bucket or repair parts) or a **general business purchase** (such as uniforms and PPE) |\n| 2. Upload the supplier PDF quote | Drop in the supplier's PDF quote and CivDocs transcribes the line items into the PO automatically for you to check |\n| 3. Apply approval limits | Any PO over your company's set dollar limit routes to an approver before it goes out |\n| 4. Push to Xero | Send the approved PO and push it straight into [Xero](/integrations/xero/purchase-orders) |\n| 5. Match the incoming invoice | When the supplier's invoice arrives, CivDocs matches it against the PO so you can check any differences before approving payment |",
      screenshot: {
        src: "/images/device/d-purchase-orders-list.webp",
        alt: "CivDocs Purchase Orders list showing POs assigned to project costs, machines or the business",
        caption: "CivDocs Purchase Orders list showing POs assigned to project costs, machines or the business",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "keep-suppliers-clean",
      h2: "Works alongside your CivDocs Suppliers list",
      body: "Every PO pulls from your supplier list under **Accounts > Companies > Suppliers**, where you store each supplier's ABN and the materials or supplies you buy from them. You can also scan a quote to pull a new supplier into your [Suppliers directory](/features/suppliers) at the same time.\n\nSee the full [Purchase Orders overview](/features/purchase-orders) and [Xero purchase orders](/integrations/xero/purchase-orders) for accounting sync details.",
    },
  ],
  faqs: [
    {
      question: "What kinds of purchases can we raise a PO for in CivDocs?",
      answer: "CivDocs supports three PO types: job and project POs assigned to a project cost, machine POs linked straight to a specific machine (like a new bucket), and general business POs for items like uniforms and PPE.",
    },
    {
      question: "Can we check and edit the line items after uploading a supplier PDF quote?",
      answer: "Yes. CivDocs transcribes the supplier's PDF quote into PO line items automatically, and you review and check them before sending or submitting for approval.",
    },
    {
      question: "Can we require approval before large POs go out?",
      answer: "Yes. You can set a dollar threshold so any PO above that amount goes to an approver before it is sent.",
    },
    {
      question: "Does CivDocs send requests for quote (RFQs) to suppliers from the PO screen?",
      answer: "Not yet. Uploading a supplier's PDF quote to populate PO line items is live now, while sending RFQs out to suppliers from CivDocs is not built yet.",
    },
  ],
  cta: {
    h2: "Raise clean purchase orders in seconds from supplier PDFs",
    body: "Start a free trial or book a walkthrough to see PDF quote-to-PO, approval limits and Xero PO sync in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/features/purchase-orders",
      title: "Purchase Orders hub",
      text: "Control project, machine and business spending with CivDocs Purchase Orders.",
    },
    {
      href: "/integrations/xero/purchase-orders",
      title: "Xero purchase orders",
      text: "How approved CivDocs POs push straight into Xero.",
    },
    {
      href: "/features/suppliers",
      title: "Suppliers",
      text: "Store supplier ABNs, materials and supplies under Accounts > Companies.",
    },
    {
      href: "/features/plant-and-equipment/machine-profitability",
      title: "Machine profitability",
      text: "Link machine POs straight to the machine's upkeep costs.",
    },
    {
      href: "/best/construction-purchase-order-software-australia",
      title: "Best construction purchase order software Australia",
      text: "Compare purchase order software for Australian civil contractors.",
    },
  ],
  dateModified: "2026-12-26",
};
