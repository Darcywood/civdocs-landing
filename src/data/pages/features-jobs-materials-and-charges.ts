import type { ContentPageData } from '@/data/pages/types';

export const featuresJobsMaterialsAndCharges: ContentPageData = {
  slug: "materials-and-charges",
  route: "/features/jobs/materials-and-charges",
  title: "Materials and Charges on Day Dockets and Jobs | CivDocs",
  description: "Set up materials and charges in CivDocs, charged per tonne, per item or per load. Operators add them in the logbook, and they go onto the day docket, the job and the invoice.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Jobs", href: "/features/jobs" },
    { name: "Materials and charges" },
  ],
  h1: "Materials and charges on the day docket and the job",
  topAnswer: "CivDocs materials and charges cover anything charged on top of machine and labour hours, such as topsoil or metres of kerb. Set each item up in Settings with how it's charged and a dollar value, turn it on for a job, and the operator adds it in the logbook. It goes onto the day's docket and the job.",
  audience: "For Australian plant hire companies and civil contractors who lose track of materials and extras written on dockets.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/m-logbook-materials.webp",
    alt: "CivDocs logbook on a phone adding a topsoil charge with the delivery docket photo attached",
    caption: "CivDocs logbook on a phone adding a topsoil charge with the delivery docket photo attached",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "loads-of-topsoil-written-on-the-back-of-a-docket",
      h2: "Loads of topsoil written on the back of a docket",
      body: "A load of topsoil or metres of kerb written on the back of a docket often got lost. Materials and charges never got charged at all, or they were priced at whatever the office guessed at the end of the month. A lot of the time things just got missed.\n\nCivDocs puts materials and charges on the same logbook day as the hours, so they're on the docket and on the job before anyone invoices.",
    },
    {
      id: "what-counts-as-a-material-or-charge",
      h2: "What counts as a material or charge",
      body: "Anything that's a material or a charge, fully customisable. Charge per tonne, per item, per load, however you want, and give it a dollar value. Items are set up in Settings.\n\n| Example from the logbook | How it's charged |\n|---|---|\n| A load of topsoil | $200 a load |\n| A kerb crew laying 30 metres of kerb | $100 a metre ($3,000) |\n| Pretty much anything else you want to charge | Give it a dollar value |",
      screenshot: {
        src: "/images/device/d-materials-settings.webp",
        alt: "CivDocs materials and charges settings listing items, units and charge rates",
        caption: "CivDocs materials and charges settings listing items, units and charge rates",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "turning-it-on-for-a-job",
      h2: "Turning it on for a job",
      body: "Materials and charges are turned on in the [job](/features/jobs). Once they're on, a blue Add materials and charges button appears in the [logbook](/features/logbook) next to Add attachment.",
    },
    {
      id: "adding-a-material-or-charge-on-the-day",
      h2: "Adding a material or charge on the day",
      body: "1. In the logbook, tap Add materials and charges.\n2. Pick the item and enter the quantity.\n3. Attach any documents if needed.\n4. It goes onto the day docket and the job.\n\nThe operator or employee picks the material or charge to add to the job, and can attach documents. It goes onto that day's docket for the supervisor to sign, and onto the job for invoicing. See [branded day dockets](/features/logbook/day-dockets) and [supervisor sign-off](/features/logbook/supervisor-sign-off).",
    },
    {
      id: "where-materials-and-charges-show-up-after-the-day",
      h2: "Where materials and charges show up after the day",
      body: "Inside a job, everything logged on it through the logbook and site diary is listed, including materials and charges, next to machine hours, attachments, labour hours, fuel levy and allowances paid.\n\nWhen you invoice, Add line item pulls up everything on the job that can be invoiced, including logbook days, materials and charges and float fees. See [construction invoicing](/features/invoicing) and [avoiding double billing](/features/invoicing/no-double-billing).",
      screenshot: {
        src: "/images/device/d-job-detail.webp",
        alt: "CivDocs job page showing materials and charges alongside machine and labour hours",
        caption: "CivDocs job page showing materials and charges alongside machine and labour hours",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "materials-and-charges-on-civil-projects",
      h2: "Materials and charges on civil projects",
      body: "On civil projects, materials and charges go against the project cost and scope. When a civil contractor invoices hourly work from a project, materials and charges ready to invoice show with the machine and plant hours. See [invoicing hourly work from civil projects](/features/invoicing/civil-projects).",
    },
    {
      id: "materials-and-charges-for-plant-hire-and-civil-crews",
      h2: "Materials and charges for plant hire and civil crews",
      body: "Materials and charges work for [plant hire companies](/plant-hire) charging extras on hire jobs and for [civil contractors](/civil-contractors) tracking materials against project costs.",
    },
  ],
  faqs: [
    {
      question: "What can we set up as a material or charge in CivDocs?",
      answer: "Anything that's a material or a charge, fully customisable. You can charge per tonne, per item, per load, however you want, and give it a dollar value.",
    },
    {
      question: "How does an operator add materials and charges to a docket?",
      answer: "Once materials and charges are turned on for the job, the operator taps Add materials and charges in the logbook, picks the item, enters the quantity and attaches any documents if needed.",
    },
    {
      question: "Where do materials and charges end up?",
      answer: "On that day's docket for the supervisor to sign, and onto the job for invoicing. On civil projects, they go against the project cost and scope.",
    },
    {
      question: "Can documents be attached to a material or charge?",
      answer: "Yes. The operator or employee can attach documents when adding the material or charge.",
    },
    {
      question: "Do materials and charges get pulled into the invoice?",
      answer: "Yes. Add line item pulls up everything on the job that can be invoiced, including logbook days, materials and charges and float fees.",
    },
  ],
  cta: {
    h2: "Stop losing materials written on the back of dockets",
    body: "Start a 14 day free trial and set up your materials and charges so they land on the docket and the job. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    {
      href: '/case-studies/jovex-group',
      title: 'Customer story',
      text: 'How Jovex Group tracks truck loads and invoices from them.',
    },
  ],
  dateModified: '2026-12-24',
};
