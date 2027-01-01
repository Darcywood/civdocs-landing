import type { ContentPageData } from '@/data/pages/types';

export const featuresFormsAndSafetyQrCodeSwmsSignOn: ContentPageData = {
  slug: "qr-code-swms-sign-on",
  route: "/features/forms-and-safety/qr-code-swms-sign-on",
  title: "QR Code SWMS Sign-On for Site Crews | CivDocs",
  description: "Generate a QR code for a SWMS in CivDocs. The crew scan it, get the form through a public link and sign, then the supervisor downloads the sign-off record for that SWMS for the day.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Forms and safety", href: "/features/forms-and-safety" },
    { name: "SWMS", href: "/features/forms-and-safety/swms" },
    { name: "QR code SWMS sign-on" },
  ],
  h1: "SWMS sign-on by QR code, with a sign-off record for the day",
  topAnswer: "CivDocs lets you generate a QR code for a SWMS. Everyone on site scans it and gets the form through a public link, then signs. Once everyone's signed, the supervisor downloads the sign-off record for that SWMS for the day. Whether people must sign before starting on site is the company's call.",
  audience: "For Australian civil contractors and plant hire companies who need SWMS signed on site and a record of who signed.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/m-swms-qr.webp",
    alt: "CivDocs SWMS QR code on a phone for the crew to scan and sign on",
    caption: "CivDocs SWMS QR code on a phone for the crew to scan and sign on",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "swms-that-nobody-actually-read",
      h2: "SWMS that nobody actually read",
      body: "SWMS sat in a folder that nobody actually read. Getting everyone to sign on site meant passing a clipboard around, and when an auditor or client asked who signed, the paperwork was hard to find.\n\nIn CivDocs, the SWMS is in [forms and safety](/features/forms-and-safety), and the crew sign it by scanning a QR code.",
    },
    {
      id: "how-qr-code-swms-sign-on-works",
      h2: "How QR code SWMS sign-on works",
      body: "1. Open the SWMS in Forms.\n2. Generate the QR code.\n3. The crew scan it and sign.\n4. The supervisor downloads the sign-off record for the day.\n\nEveryone scans the QR code and gets the form through a public link, so they can open and sign it from their phone.",
    },
    {
      id: "what-the-sign-off-record-gives-you",
      h2: "What the sign-off record gives you",
      body: "Once everyone's signed, the supervisor downloads the sign-off record for that SWMS for the day. That gives the supervisor a record of the sign-on for that day.\n\n| Step | Who | What happens |\n|---|---|---|\n| Generate the QR code | Supervisor or admin | A QR code is generated for the form |\n| Scan and sign | Crew on site | Everyone scans it, gets the form through a public link and signs |\n| Download the record | Supervisor | Downloads the sign-off record for that SWMS for the day |",
      screenshot: {
        src: "/images/device/d-forms-swms.webp",
        alt: "CivDocs Forms WHS tab listing SWMS documents that can have a QR code generated",
        caption: "CivDocs Forms WHS tab listing SWMS documents that can have a QR code generated",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "signing-before-starting-on-site",
      h2: "Signing before starting on site",
      body: "Whether people must sign before starting on site is the company's call. CivDocs records the sign-on, and the company decides its own site rules.",
    },
    {
      id: "swms-in-civdocs",
      h2: "SWMS in CivDocs",
      body: "CivDocs handles SWMS, including project-specific SWMS. AI writes the SWMS from a description of the job, and you can upload the company's own Word SWMS and fill it in inside CivDocs. See the [SWMS app](/features/forms-and-safety/swms) for how SWMS are created and kept.",
    },
    {
      id: "qr-code-sign-on-for-civil-and-plant-hire-crews",
      h2: "QR code sign-on for civil and plant hire crews",
      body: "Forms is the same in civil contractor and plant hire view modes, so QR code sign-on works for [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire). You can also build your own forms with the [custom form builder](/features/forms-and-safety/custom-form-builder), and keep [prestarts](/features/prestarts) in the same place.",
    },
  ],
  faqs: [
    {
      question: "How does the crew sign a SWMS with a QR code?",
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
    {
      question: "Do crew need the CivDocs app to sign the SWMS?",
      answer: "Everyone scans the QR code and gets the form through a public link.",
    },
    {
      question: "Can we use QR code sign-on with our own Word SWMS?",
      answer: "You can upload the company's own Word SWMS and fill it in inside CivDocs. Generate a QR code for a form to have the crew sign it.",
    },
  ],
  cta: {
    h2: "Get your SWMS signed on site by QR code",
    body: "Start a 14 day free trial and set up QR code SWMS sign-on for your crews. Or book a call and we'll show you how it works.",
  },
  dateModified: '2026-12-24',
};
