import type { ContentPageData } from '@/data/pages/types';

export const featuresSuppliers: ContentPageData = {
  slug: "suppliers",
  route: "/features/suppliers",
  title: "Supplier Management for Civil Contractors & Plant Hire | CivDocs",
  description: "Keep all your civil suppliers, ABNs and material prices in one place under Accounts > Companies. Import by CSV or scan a supplier quote, add supplies to jobs and raise POs fast.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Suppliers" },
  ],
  h1: "Supplier management and company directory for civil contractors",
  topAnswer: "CivDocs keeps your Suppliers and Clients together under Accounts > Companies. Store each supplier's name, ABN and the materials or supplies you buy from them, bulk add suppliers by importing a CSV or scanning a supplier quote, add their materials straight to jobs and select them on purchase orders without retyping details.",
  audience: "For civil contractors, project managers and office admins tired of supplier lists living in spreadsheets and prices buried in old quote emails.",
  proof: {
    text: "Every supplier's ABN, materials and supplies sit in one editable directory under Accounts > Companies, ready for jobs and Purchase Orders.",
  },
  screenshot: {
    src: "/images/device/d-suppliers.webp",
    alt: "CivDocs Accounts Companies Suppliers list showing supplier names, ABNs and materials supplied",
    caption: "CivDocs Accounts Companies Suppliers list showing supplier names, ABNs and materials supplied",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "supplier-spreadsheets",
      h2: "Why supplier details in inboxes and spreadsheets slow down every PO",
      body: "When supplier lists live in someone's head or an old spreadsheet, every new purchase order means digging through emails to find the right ABN and last month's material prices. Nobody has a clean view of what supplies actually cost across jobs.",
    },
    {
      id: "what-suppliers-stores",
      h2: "What CivDocs Accounts > Companies > Suppliers handles",
      body: "Open the three dots on the left-hand menu and go to **Accounts > Companies**, where you will see two clean lists: **Suppliers** and **Clients**.\n\n| Capability | How it works in CivDocs |\n|---|---|\n| Supplier profile | Store each supplier's name and ABN; every supplier record is editable anytime |\n| Materials and supplies | Record the materials and supplies you buy from each supplier so they can be added straight to a job |\n| Used on Purchase Orders | Pick saved suppliers directly when raising [Purchase Orders](/features/purchase-orders) or turning a [PDF quote into a PO](/features/purchase-orders/quote-to-po) |\n| Fast bulk entry | Add suppliers one by one, import a CSV of suppliers, or scan a quote to pull the supplier straight in |\n| Accounting sync note | Suppliers are managed directly in CivDocs and do not sync from Xero, MYOB or QuickBooks |",
      screenshot: {
        src: "/images/device/d-purchase-order-from-quote.webp",
        alt: "CivDocs purchase order with a saved supplier selected",
        caption: "CivDocs purchase order with a saved supplier selected",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "how-to-add-suppliers",
      h2: "How to add or bulk import suppliers",
      body: "**Add a single supplier:**\n\n1. Click the three dots on the left menu and go to **Accounts > Companies**.\n2. Open the **Suppliers** list and add the supplier with its name and ABN.\n3. Add the materials and supplies you buy from them.\n\n**Bulk add suppliers:**\n\n1. Go to **Accounts > Companies > Suppliers**.\n2. Import a CSV of your existing suppliers, or scan a supplier quote to pull the supplier in automatically.\n\nYour **Clients** list sits right beside Suppliers in the same Companies screen; see [CivDocs Clients](/features/clients) for client rates, fuel levies and onboarding.",
    },
  ],
  faqs: [
    {
      question: "Where do I find Suppliers in CivDocs?",
      answer: "Click the three dots on the left-hand navigation menu, then go to Accounts > Companies. You will see both your Suppliers list and your Clients list there.",
    },
    {
      question: "Do suppliers sync automatically from Xero, MYOB or QuickBooks?",
      answer: "No. Suppliers do not sync from Xero, MYOB or QuickBooks. They are added directly in CivDocs by manual entry, CSV import or scanning a supplier quote.",
    },
    {
      question: "Can we save the materials we buy from each supplier?",
      answer: "Yes. You can store the materials and supplies you buy from each supplier on their profile and add them directly to jobs.",
    },
    {
      question: "How do we import a big list of existing suppliers quickly?",
      answer: "Go to Accounts > Companies > Suppliers and import a CSV file of your suppliers, or scan quotes as they come in to pull suppliers straight into CivDocs.",
    },
  ],
  cta: {
    h2: "Get your supplier list and material rates out of spreadsheets",
    body: "Start a free trial or book a walkthrough to import your suppliers by CSV and connect them to jobs and Purchase Orders.",
  },
  relatedLinks: [
    {
      href: "/features/purchase-orders",
      title: "Purchase Orders",
      text: "Raise project, machine and general business POs using your saved suppliers.",
    },
    {
      href: "/features/purchase-orders/quote-to-po",
      title: "Quote to PO",
      text: "Upload a supplier PDF quote and transcribe it into PO line items.",
    },
    {
      href: "/features/clients",
      title: "Clients",
      text: "Manage clients, per-client rates, fuel levies and onboarding under Companies.",
    },
    {
      href: "/features/jobs/materials-and-charges",
      title: "Materials and charges",
      text: "Track materials and charges on plant hire jobs and civil projects.",
    },
    {
      href: "/best/construction-purchase-order-software-australia",
      title: "Best construction purchase order software Australia",
      text: "Compare purchase order software for Australian civil contractors.",
    },
  ],
  dateModified: "2026-12-26",
};
