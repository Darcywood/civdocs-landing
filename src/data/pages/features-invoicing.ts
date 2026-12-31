import type { ContentPageData } from '@/data/pages/types';

export const featuresInvoicing: ContentPageData = {
  slug: "invoicing",
  route: "/features/invoicing",
  title: "Construction Invoicing Software: Invoices from Day Dockets | CivDocs",
  description: "CivDocs builds invoices from signed day dockets, materials, charges and float fees. Pick a date range, select all, and send a draft to Xero, MYOB or QuickBooks with dockets attached for Xero and QuickBooks.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Invoicing" },
  ],
  h1: "Construction invoicing built from your day dockets",
  topAnswer: "CivDocs invoicing turns signed day dockets, materials, charges and float fees into invoices for plant hire companies and civil contractors. Pick a date range, select everything on the job, and the invoice lands as a draft in Xero, MYOB or QuickBooks, with the day dockets attached for Xero and QuickBooks.",
  audience: "For Australian plant hire companies and civil contractors invoicing from day dockets.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-invoice-builder.webp",
    alt: "CivDocs Create Invoice screen with day docket lines, rates and a total before syncing",
    caption: "CivDocs Create Invoice screen with day docket lines, rates and a total before syncing",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-end-of-month-used-to-look-like",
      h2: "What end of month used to look like",
      body: "CivDocs builds invoices from signed day dockets, so the office picks a date range and selects the job instead of retyping paper dockets.\n\nFor most plant hire and civil businesses, the end of the month meant days adding up paper dockets, retyping every line into Xero, charges getting missed, and clients disputing invoices because the dockets weren't attached. Civil contractors often ran a separate system or spreadsheet just for hire work, jumping between apps, and hourly work on projects never got invoiced properly.\n\nCivDocs invoices from what the crew already logged. Everything signed off in the [logbook](/features/logbook) sits on the job, ready to go onto an invoice.",
    },
    {
      id: "where-invoicing-lives",
      h2: "Where invoicing lives",
      body: "On the plant hire side, go to [Jobs](/features/jobs) in the side menu. Click Create invoice from the jobs list, or open a job and click Create invoice. The [owner dashboard](/features/dashboard) also shows everything that's ready to invoice, and you can invoice from there.\n\nThe jobs overview shows each job's revenue, hours worked and what's ready to be invoiced, with Open job and Create invoice buttons on each job. Invoices start from the job, see [plant hire jobs](/features/jobs).",
    },
    {
      id: "building-the-invoice",
      h2: "Building the invoice",
      body: "The invoice builder is a standard invoice builder.\n\n- With Xero, MYOB or QuickBooks connected, pick the contact from your accounting software's contact list.\n- Add line item pulls up everything on the job that can be invoiced: logbook days, materials and charges, float fees, the lot.\n- Filter by month, week or day. A date picker lets you choose a range, for example the 1st to the 30th for end-of-month invoicing, then click Select all.\n- Each line shows the docket number in the description, so every line can be matched back to its [day docket](/features/logbook/day-dockets).\n- Tax is shown at the bottom. Leave that to your accounting software.\n\n**Options**\n\n- **Combine line items:** pushes the lines through as a bulk amount of hours instead of line by line.\n- **PO:** the client's PO number is stored on the CivDocs job. With this on, it goes into the PO field on the Xero invoice.",
      screenshot: {
        src: "/images/pages/features-invoicing-builder.webp",
        alt: "CivDocs invoice builder showing master docket lines, rates and a weekly total",
        caption: "The invoice builder pulling master docket lines and rates into a weekly total.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "end-of-month-invoicing-for-a-job-step-by-step",
      h2: "End-of-month invoicing for a job, step by step",
      body: "1. Go to Jobs and click Create invoice on the job (or open the job and click Create invoice).\n2. Pick the client contact from your accounting software.\n3. Click Add line item.\n4. Filter by month and pick the date range, for example the 1st to the 30th.\n5. Click Select all.\n6. Turn on Combine line items or PO if you need them.\n7. Click Create invoice. It lands in Xero, MYOB or QuickBooks as a draft, with dockets attached for Xero and QuickBooks.\n8. Check it and send it from your accounting software.\n\nThe Jobs doc puts it simply: the old way took hours and hours, compared with about 30 seconds in CivDocs.\n\nFor the monthly routine for plant hire, see [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing).",
    },
    {
      id: "no-double-billing",
      h2: "No double billing",
      body: "Once a logbook day or charge is invoiced, it's marked as invoiced. The job shows what's still left to invoice. If you do need to bill something twice, CivDocs flags it. That takes away the guesswork of working out which days from last month already went on an invoice.",
    },
    {
      id: "syncing-to-your-accounting-software",
      h2: "Syncing to your accounting software",
      body: "Click Create invoice and it syncs to Xero, MYOB or QuickBooks as a draft, so you can make changes there before it goes to the client. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support attaching the dockets. More on [day dockets attached to the invoice](/features/invoicing/dockets-attached).\n\nYou can also set your own invoice numbering for Xero, QuickBooks and MYOB, with your own prefix and starting number, under Settings > Organisations > Invoice numbering. See [CivDocs integrations](/integrations) and [CivDocs and Xero](/integrations/xero) for more on what syncs.",
      screenshot: {
        src: "/images/pages/features-invoicing-builder.webp",
        alt: "CivDocs invoice builder showing master docket lines, rates and a weekly total before the invoice is synced",
        caption: "Invoice lines built from signed dockets, ready to sync as a draft.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "master-day-dockets-and-invoicing",
      h2: "Master day dockets and invoicing",
      body: "On hourly hire sites with lots of machines, the admin builds one master day docket for the whole site. All the machines' rates go under that job, ready to invoice at the end of the month. Select the master dockets, for example Master Docket 5 or every master docket for the whole month, and click Create invoice.",
    },
    {
      id: "civil-contractors-invoicing-hourly-work-from-a-project",
      h2: "Civil contractors: invoicing hourly work from a project",
      body: "Civil contractors can invoice hourly and day-rate work straight from a civil contractor project, without flicking over to plant hire view mode. This is separate from progress claims.\n\n- Turn on invoicing in the project settings when you set the project up.\n- Create day dockets on the project as usual.\n- In Projects, click Create invoice at the top. It shows all the machine and plant hours, materials and charges ready to invoice.\n- It works the same as plant hire invoicing: date range, Select all, dockets attached, and a draft in Xero, MYOB or QuickBooks.\n\nSo a [civil contractor](/civil-contractors) running project work and hourly hire can invoice both from the one system.",
    },
    {
      id: "client-rates-fuel-levies-and-payment-terms",
      h2: "Client rates, fuel levies and payment terms",
      body: "Rates aren't set per job. They're set per client, and client rates always override the standard machine rates. For example, a grader's normal rate might be $160 an hour, with Client A charged $150 and Client B charged $180. If the job is linked to Client B, CivDocs charges that grader at $180.\n\nYou can also set payment terms and a fuel levy per client: a percentage on top of particular machines (10%, 11%, whatever you want), or against a budgeted fuel rate, for example budgeted at $2 a litre with an actual cost of $2.30. CivDocs works off what the machine burns per hour, works out the variance, and charges the client accordingly.",
    },
    {
      id: "ready-to-invoice-on-the-dashboard",
      h2: "Ready to invoice on the dashboard",
      body: "The dashboard's Ready to invoice card shows every job that's been worked but isn't on an invoice yet. It shows the total, the number of jobs, and the age of the oldest unbilled work, so an invoice never gets missed. You can create an invoice straight from the dashboard.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"End of month invoicing takes 20 minutes, not half a day.\"\n>\n> Harry, HLM Earthworks\n\n> \"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"\n>\n> Morgan, Fogarty Earthmoving",
    },
  ],
  faqs: [
    {
      question: "Which accounting software does CivDocs invoicing sync to?",
      answer: "CivDocs invoices sync to Xero, MYOB or QuickBooks as a draft, so you can check and change them there before sending. With your accounting software connected, you pick the client contact from its contact list.",
    },
    {
      question: "Are the day dockets attached to the invoice?",
      answer: "For Xero and QuickBooks, yes. The day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support attaching the dockets.",
    },
    {
      question: "How does CivDocs stop the same day being invoiced twice?",
      answer: "Once a logbook day or charge is invoiced, it's marked as invoiced, and the job shows what's still left to invoice. If something would be billed twice, CivDocs flags it.",
    },
    {
      question: "Can civil contractors invoice hourly work from a project?",
      answer: "Yes. Turn on invoicing in the project settings, create the day dockets on the project, then go to Projects and click Create invoice. It works the same as plant hire invoicing and is separate from progress claims.",
    },
    {
      question: "Can we use our own invoice numbers?",
      answer: "Yes. Go to Settings > Organisations > Invoice numbering and enter your own prefix and starting number for Xero, QuickBooks and MYOB.",
    },
    {
      question: "Does the client's PO number go on the invoice?",
      answer: "Yes. The client's PO number is stored on the CivDocs job. Turn on the PO option when building the invoice and it goes into the PO field on the Xero invoice.",
    },
  ],
  cta: {
    h2: "Get end of month invoicing down to minutes",
    body: "Start a 14 day free trial and build your next invoice from signed day dockets. Or book a call and we'll show you how it works for your jobs.",
  },
  relatedLinks: [
    {
      href: "/features/invoicing/no-double-billing",
      title: "No double billing",
      text: "Invoiced days and charges are marked as invoiced, and anything billed twice is flagged.",
    },
    {
      href: "/features/invoicing/civil-projects",
      title: "Invoicing hourly work from civil projects",
      text: "Civil contractors can invoice hourly and day-rate work straight from a project.",
    },
    {
      href: "/civil-contractors/invoicing-software",
      title: "Civil contractor invoicing software",
      text: "Invoice hourly and day-rate project work, dayworks and variations from civil projects.",
    },
    {
      href: "/plant-hire/hourly-plant-hire-invoicing",
      title: "Hourly plant hire invoicing",
      text: "Invoice hourly plant hire jobs from signed day dockets, rate cards, attachments and floats.",
    },
    {
      href: "/best/civil-invoicing-software-australia",
      title: "Best civil invoicing software in Australia",
      text: "Compare CivDocs with Varicon, Cloudcon, Assignar, Docketbook and NextMinute.",
    },
    {
      href: "/best/docket-to-invoice-software-australia",
      title: "Best docket to invoice software in Australia",
      text: "Compare software that turns signed dockets into accounting draft invoices.",
    },
    {
      href: "/integrations/myob/invoicing",
      title: "MYOB invoicing from dockets",
      text: "Push signed dockets into MYOB draft invoices.",
    },
    {
      href: "/integrations/quickbooks/invoicing",
      title: "QuickBooks invoicing from dockets",
      text: "Push signed dockets into QuickBooks draft invoices with combined docket PDFs.",
    },
  ],
  dateModified: '2026-12-24',
};
