import type { ContentPageData } from '@/data/pages/types';

export const featuresPipelineLeads: ContentPageData = {
  slug: "pipeline-leads",
  route: "/features/pipeline-leads",
  title: "Construction CRM for Leads & Tender Pipeline | CivDocs",
  description: "Track incoming civil enquiries and tender due dates in CivDocs Pipeline > Leads. Drag leads across stages, connect your website enquiry form, set follow-up reminders and convert to a quote.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Pipeline & Leads" },
  ],
  h1: "Construction CRM for incoming leads and tender follow-ups",
  topAnswer: "CivDocs Pipeline > Leads (available in civil contractor view mode) is a built-in CRM board for incoming jobs and tenders. Add leads manually or connect your website enquiry form so new enquiries land straight in CivDocs, drag cards across six stages from New to Won or Lost, set email follow-up reminders for assigned staff and convert a lead straight into a quote with all its details carried across.",
  audience: "For civil contractors and estimators who want incoming enquiries, site visits and tender due dates out of inboxes and sticky notes.",
  proof: {
    text: "Track every enquiry from website form to Won across six drag-and-drop stages, with tender due dates, assigned email reminders and one-click conversion into a quote.",
  },
  screenshot: {
    src: "/images/device/d-pipeline-leads.webp",
    alt: "CivDocs Pipeline Leads board with lead cards across New, Contacted, Site visit, Pricing submitted, Won and Lost",
    caption: "CivDocs Pipeline Leads board with lead cards across New, Contacted, Site visit, Pricing submitted, Won and Lost",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "sticky-notes-and-missed-tenders",
      h2: "Why civil enquiries fall through the cracks",
      body: "Without a simple pipeline board, incoming work gets lost fast:\n\n- Enquiries sit buried in one person's inbox or scribbled on a sticky note on the dash.\n- Tender due dates creep up and get missed.\n- Nobody follows up after a site visit.\n- Management has no clear view of how much work is sitting in the pipeline.",
    },
    {
      id: "pipeline-leads-features",
      h2: "What CivDocs Pipeline > Leads gives your estimating team",
      body: "Open **Pipeline > Leads** from the sidebar menu in civil contractor view mode.\n\n| Feature | How it works in CivDocs |\n|---|---|\n| Lead details | Record job name, client, source, contact name, site address, estimated value, tender due date, current stage and assigned owner |\n| Website enquiry form connection | Copy a small code snippet from CivDocs onto your website's enquiry form so new website enquiries drop straight into Pipeline > Leads automatically |\n| Six-stage drag-and-drop board | Columns for **New**, **Contacted**, **Site visit**, **Pricing submitted**, **Won** and **Lost**. Drag each lead card across as it progresses |\n| Custom follow-up reminders | Set a reminder date and time on any lead; CivDocs emails the assigned person so no follow-up gets forgotten |\n| Turn a lead into a quote | Move a lead straight into a quote with client, site address, estimated value and contact details carried across automatically. Once the quote is accepted, the lead moves to **Won** |",
      screenshot: {
        src: "/images/device/d-pipeline-lead-detail.webp",
        alt: "CivDocs lead detail showing the client, estimated value, tender due date, stage and follow-up reminder",
        caption: "CivDocs lead detail showing the client, estimated value, tender due date, stage and follow-up reminder",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "how-to-run-leads",
      h2: "How to capture and follow up a lead in CivDocs",
      body: "1. Go to **Pipeline > Leads** in civil contractor view mode and click **Add lead** (or connect your website enquiry form using the code from CivDocs).\n2. Enter the job name, client, source, contact, site address, estimated value, tender due date, stage and assigned person.\n3. Open the lead to set a custom follow-up reminder, which emails whoever the lead is assigned to.\n4. Drag the card across the board from **New** through **Contacted**, **Site visit** and **Pricing submitted**.\n5. When it is ready to price, turn the lead into a quote so all its details carry straight across.\n\nSee the full [Civil Contractors overview](/civil-contractors) for how CivDocs handles civil operations from site diary to invoicing.",
    },
  ],
  faqs: [
    {
      question: "Where do I find Pipeline > Leads in CivDocs?",
      answer: "Pipeline > Leads is in the sidebar menu when you are in civil contractor view mode.",
    },
    {
      question: "Can enquiries from our website go straight into CivDocs Leads?",
      answer: "Yes. CivDocs gives you a small snippet of code to add to your website's enquiry form so new enquiries land directly inside Pipeline > Leads automatically.",
    },
    {
      question: "What stages are on the Leads board?",
      answer: "The board has six drag-and-drop columns: New, Contacted, Site visit, Pricing submitted, Won and Lost.",
    },
    {
      question: "What happens when we turn a lead into a quote?",
      answer: "All of the lead's details (client, site address, estimated value and contact details) carry straight across into the quote, and once the quote is accepted the lead moves to Won.",
    },
  ],
  cta: {
    h2: "Stop losing tenders in your inbox",
    body: "Start a free trial or book a walkthrough to see Pipeline > Leads, website form capture and follow-up reminders in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/civil-contractors",
      title: "Civil contractors hub",
      text: "Job cost tracking, site diary, timesheets and invoicing for civil contractors.",
    },
    {
      href: "/features/clients",
      title: "Clients",
      text: "Store client details, rates, onboarding forms and active jobs.",
    },
    {
      href: "/guides/view-switching",
      title: "Civil contractor vs plant hire views",
      text: "How view modes tailor the CivDocs sidebar to your business.",
    },
    {
      href: "/civil-contractors/project-budgets",
      title: "Project budgets",
      text: "Track budgets and work complete once won work moves onto site.",
    },
  ],
  dateModified: "2026-12-26",
};
