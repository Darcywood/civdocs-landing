import type { ContentPageData } from '@/data/pages/types';

export const featuresFormsAndSafetyMachineDocuments: ContentPageData = {
  slug: "machine-documents",
  route: "/features/forms-and-safety/machine-documents",
  title: "Share Machine Risk Assessments and Documents by Link | CivDocs",
  description: "In CivDocs Forms, every machine shows its risk assessment, service history, operator's manual and insurances. Export data sends a public link with the machine's documents to anyone by SMS or email.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Forms and safety", href: "/features/forms-and-safety" },
    { name: "Machine documents" },
  ],
  h1: "Share a machine's risk assessment and documents by public link",
  topAnswer: "In CivDocs Forms, the Machines tab shows every machine in the company with a photo, along with its risk assessment, service history, operator's manual and insurances. When an engineer or client asks for a machine's paperwork, tap Export data on the machine and enter their mobile or email. They get a public link with the machine's documents.",
  audience: "For Australian plant hire companies and civil contractors asked for machine risk assessments and paperwork by clients, engineers and auditors.",
  proof: {
    text: "\"Perfect for tracking UTS/GPS and float movements.\"",
    attribution: "Reece, Glade Civil",
  },
  screenshot: {
    src: "/images/device/d-machine-compliance.webp",
    alt: "CivDocs Forms Machines tab listing each machine with its risk assessment, service history and documents",
    caption: "CivDocs Forms Machines tab listing each machine with its risk assessment, service history and documents",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "scrambling-for-machine-paperwork",
      h2: "Scrambling for machine paperwork",
      body: "Every time an auditor or client asked for the paperwork, it was a scramble. Risk assessments, manuals and insurance papers were spread across folders, emails and ute gloveboxes.\n\nIn CivDocs, each machine's documents sit with the machine in [forms and safety](/features/forms-and-safety), ready to send.",
    },
    {
      id: "whats-on-each-machine",
      h2: "What's on each machine",
      body: "The Machines tab opens first in Forms. It lists every machine in the company, with a photo.\n\n| On the machine | What it is |\n|---|---|\n| Risk assessment | The machine's risk assessment |\n| Service history | The machine's service history |\n| Operator's manual | The machine's operator's manual |\n| Insurances | The machine's insurances |\n| Start prestart | Opens the prestart wizard with that machine already selected |\n| Export data | Sends a public CivDocs link with that machine's documents to anyone, by SMS or email |\n\nDocuments are uploaded when the machine is added in [plant and equipment](/features/plant-and-equipment): the risk assessment, operator's manual, service history and insurances.",
    },
    {
      id: "sending-a-machines-documents-to-an-engineer-or-client",
      h2: "Sending a machine's documents to an engineer or client",
      body: "1. Go to Forms > Machines.\n2. Tap Export data on the machine.\n3. Enter their mobile or email. They get a public link with the machine's documents.",
      screenshot: {
        src: "/images/device/m-machine-documents.webp",
        alt: "CivDocs machine documents on a phone showing the risk assessment, service history, manual and insurance",
        caption: "CivDocs machine documents on a phone showing the risk assessment, service history, manual and insurance",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "starting-a-prestart-from-the-machine",
      h2: "Starting a prestart from the machine",
      body: "Start prestart opens the prestart wizard with that machine already selected. See [prestarts](/features/prestarts) for the 3-step checklist. The second tab in Forms shows all prestarts for all machines.",
    },
    {
      id: "if-you-need-a-risk-assessment",
      h2: "If you need a risk assessment",
      body: "Each machine shows its risk assessment. If you need one, the [free machine risk assessment generator](/free-tools/risk-assessment) on the CivDocs website builds a risk assessment for common machine types. You can also read about [plant risk assessments for civil contractors](/blog/plant-risk-assessment-civil-contractors-australia) and [QR codes for plant risk assessments](/blog/qr-code-plant-risk-assessment-machine-australia-2026).",
    },
    {
      id: "machine-documents-for-plant-hire-and-civil-fleets",
      h2: "Machine documents for plant hire and civil fleets",
      body: "Forms is the same in civil contractor and plant hire view modes, so machine documents work the same for [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "What documents does each machine show in CivDocs Forms?",
      answer: "Its risk assessment, service history, operator's manual and insurances. Every machine in the company is listed with a photo.",
    },
    {
      question: "How do we send a machine's documents to a client or engineer?",
      answer: "In Forms > Machines, tap Export data on the machine and enter their mobile or email. They get a public link with the machine's documents.",
    },
    {
      question: "Can the machine's documents be sent by SMS or email?",
      answer: "Yes. Export data sends a public CivDocs link with that machine's documents to anyone, by SMS or email.",
    },
    {
      question: "Can we start a prestart from the Machines tab?",
      answer: "Yes. Start prestart opens the prestart wizard with that machine already selected.",
    },
    {
      question: "Where do we upload a machine's documents?",
      answer: "When the machine is added in Plant > Machines, upload the risk assessment, operator's manual, service history and insurances.",
    },
  ],
  cta: {
    h2: "Have every machine's paperwork ready to send",
    body: "Start a 14 day free trial and keep each machine's risk assessment and documents in one place, ready to share by link. Or book a call and we'll show you Forms.",
  },
  dateModified: '2026-12-24',
};
