import type { ContentPageData } from '@/data/pages/types';

export const featuresFormsAndSafetySwms: ContentPageData = {
  slug: "swms",
  route: "/features/forms-and-safety/swms",
  title: "SWMS App Australia: AI-Written SWMS, Word SWMS and QR Sign-On | CivDocs",
  description: "Create SWMS in CivDocs, including project-specific SWMS written by AI from a job description, or upload your own Word SWMS and fill it in. The crew signs on site by scanning a QR code.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Forms and safety", href: "/features/forms-and-safety" },
    { name: "SWMS" },
  ],
  h1: "SWMS app for Australian civil and plant hire crews",
  topAnswer: "CivDocs is a SWMS app for Australian civil contractors and plant hire companies. Create SWMS, including project-specific SWMS, with AI writing the SWMS from a description of the job, or upload your own Word SWMS and fill it in inside CivDocs. The crew signs on site by scanning a QR code, and the supervisor can download the sign-off record.",
  audience: "For Australian civil contractors and plant hire companies who want SWMS written, signed and easy to find.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/device/d-forms-swms.webp",
    alt: "CivDocs Forms WHS tab listing SWMS documents with View, Edit and Fill actions",
    caption: "CivDocs Forms WHS tab listing SWMS documents with View, Edit and Fill actions",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "swms-that-nobody-actually-read",
      h2: "SWMS that nobody actually read",
      body: "The old way was SWMS that nobody actually read, and a scramble every time an auditor or client asked for the paperwork. CivDocs keeps SWMS in [forms and safety](/features/forms-and-safety), where the crew can open them on their phone and sign on site.",
    },
    {
      id: "three-ways-to-get-a-swms-into-civdocs",
      h2: "Three ways to get a SWMS into CivDocs",
      body: "| Option | How it works |\n|---|---|\n| SWMS written by AI | AI writes the SWMS from a description of the job |\n| Project-specific SWMS | SWMS set up for a particular project |\n| Your own Word SWMS | Upload the company's own Word SWMS and fill it in inside CivDocs, a bit like Apple Preview |\n\nEvery form in CivDocs is fully customisable, so the SWMS can match how your company writes them.",
    },
    {
      id: "using-your-own-word-swms",
      h2: "Using your own Word SWMS",
      body: "If your company already has its own SWMS in Word, you can upload it and fill it in inside CivDocs. The fields need tagging first so CivDocs knows where they go. You can do the tagging yourself using Claude, or Darcy can walk you through it.",
    },
    {
      id: "swms-sign-on-by-qr-code",
      h2: "SWMS sign-on by QR code",
      body: "To get the crew to sign a SWMS on site:\n\n1. Open the SWMS in Forms.\n2. Generate the QR code.\n3. The crew scan it and sign. Everyone who scans it gets the form through a public link.\n4. Once everyone's signed, the supervisor downloads the sign-off record for that SWMS for the day.\n\nWhether people must sign before starting on site is the company's call.",
      screenshot: {
        src: "/images/device/m-swms-sign.webp",
        alt: "CivDocs SWMS open on a phone for the crew to read and sign",
        caption: "CivDocs SWMS open on a phone for the crew to read and sign",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "swms-alongside-prestarts-and-other-safety-forms",
      h2: "SWMS alongside prestarts and other safety forms",
      body: "SWMS sit next to the rest of your safety paperwork in Forms: [prestarts](/features/prestarts), OHS forms, ISO documents and custom forms. Faults found on a prestart are covered in [plant fault reporting](/features/prestarts/fault-reporting).\n\nSWMS are used by [civil contractors](/civil-contractors) on their projects and by [plant hire companies](/plant-hire) working on clients' sites.",
    },
  ],
  faqs: [
    {
      question: "Can AI write a SWMS in CivDocs?",
      answer: "Yes. AI writes the SWMS from a description of the job. CivDocs also handles project-specific SWMS.",
    },
    {
      question: "Can we use our own Word SWMS?",
      answer: "Yes. Upload the company's own Word SWMS and fill it in inside CivDocs. The fields need tagging first so CivDocs knows where they go. You can do it using Claude, or Darcy can walk you through it.",
    },
    {
      question: "How does the crew sign a SWMS?",
      answer: "Generate a QR code for the SWMS. Everyone scans it and gets the form through a public link, then signs.",
    },
    {
      question: "Can the supervisor get a record of who signed the SWMS?",
      answer: "Yes. Once everyone's signed, the supervisor downloads the sign-off record for that SWMS for the day.",
    },
    {
      question: "Does CivDocs make the crew sign the SWMS before starting on site?",
      answer: "Whether people must sign before starting on site is the company's call.",
    },
  ],
  cta: {
    h2: "Get your SWMS written, signed and easy to find",
    body: "Start a 14 day free trial and set up your SWMS in CivDocs, with QR code sign-on for the crew. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/forms-and-safety/qr-code-swms-sign-on",
      title: "QR code SWMS sign-on",
      text: "The crew scan a QR code, get the SWMS through a public link and sign, and the supervisor downloads the sign-off record for the day.",
    },
    {
      href: "/best/civil-safety-forms-and-swms-app-australia",
      title: "Best civil safety forms and SWMS app in Australia",
      text: "Buyer guide comparing civil safety forms and SWMS apps, with CivDocs listed first.",
    },
  ],
  dateModified: '2026-12-24',
};
