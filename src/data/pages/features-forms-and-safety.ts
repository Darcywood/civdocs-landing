import type { ContentPageData } from '@/data/pages/types';

export const featuresFormsAndSafety: ContentPageData = {
  slug: "forms-and-safety",
  route: "/features/forms-and-safety",
  title: "Construction Forms App Australia: SWMS, Safety and Custom Forms | CivDocs",
  description: "CivDocs Forms keeps prestarts, SWMS, OHS, ISO and custom forms in one place. Build your own forms, assign them to your crew, get SWMS signed by QR code and have recurring forms block the timesheet until they're done.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Forms and safety" },
  ],
  h1: "Construction forms app for SWMS, safety and custom forms",
  topAnswer: "CivDocs Forms is a construction forms app for Australian civil contractors and plant hire companies. It keeps machine prestarts and documents, SWMS, OHS, ISO and custom forms in one place, lets you build your own forms and assign them to your crew, and gets SWMS signed on site by QR code.",
  audience: "For Australian civil contractors and plant hire companies who are sick of chasing paper forms.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-forms-swms.webp",
    alt: "CivDocs Forms WHS tab listing SWMS documents with upload and create buttons",
    caption: "CivDocs Forms WHS tab listing SWMS documents with upload and create buttons",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "the-paper-forms-it-replaces",
      h2: "The paper forms it replaces",
      body: "Paper prestart and form books floated around in the ute. Forms never got handed in. SWMS sat in a folder that nobody actually read. And every time an auditor or client asked for the paperwork, it was a scramble.\n\nForms in CivDocs puts all of it in one place in the sidebar, the same in civil contractor and plant hire view modes.",
    },
    {
      id: "whats-in-forms",
      h2: "What's in Forms",
      body: "| Part of Forms | What it does |\n|---|---|\n| Machines tab (opens first) | Every machine in the company with a photo, showing its risk assessment, service history, operator's manual and insurances. Start prestart opens the prestart wizard with that machine already selected. Export data sends a public link with the machine's documents to anyone by SMS or email |\n| Prestarts tab | All prestarts for all machines |\n| SWMS | SWMS, including project-specific SWMS. AI writes the SWMS from a description of the job |\n| Word document SWMS | Upload the company's own Word SWMS and fill it in inside CivDocs |\n| Custom forms | Build anything you want |\n| OHS | Health and safety forms, fully customisable |\n| ISO documents | ISO documents, fully customisable |\n\nFor SWMS in detail, see the [SWMS app](/features/forms-and-safety/swms) page.",
    },
    {
      id: "machine-documents-sent-to-an-engineer-or-client",
      h2: "Machine documents sent to an engineer or client",
      body: "When an engineer or client asks for a machine's paperwork, go to Forms > Machines, tap Export data on the machine and enter their mobile or email. They get a public link with the machine's documents, such as its risk assessment.\n\nPrestarts can be started from the same tab. See [prestarts](/features/prestarts) for the 3-step checklist, [plant fault reporting](/features/prestarts/fault-reporting) and [custom prestarts by machine type](/features/prestarts/custom-prestarts-by-machine-type).",
      screenshot: {
        src: "/images/device/m-forms-list.webp",
        alt: "CivDocs Forms home on a phone showing the Plant and Equipment, WHS and Compliance tabs",
        caption: "CivDocs Forms home on a phone showing the Plant and Equipment, WHS and Compliance tabs",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "swms-sign-on-by-qr-code",
      h2: "SWMS sign-on by QR code",
      body: "Generate a QR code for a form. Everyone scans it and gets the form through a public link. Once everyone's signed, the supervisor downloads the sign-off record for that SWMS for the day. Whether people must sign before starting on site is the company's call.",
    },
    {
      id: "build-your-own-forms",
      h2: "Build your own forms",
      body: "The custom form builder lets you add any question you want, from signature blocks to PDF uploads. From there you can:\n\n- email chosen people when a form is completed\n- assign certain people to fill out a form, which then pops up on their dashboard\n- set recurring forms, so someone does a form weekly (for example every Monday), monthly or yearly\n\nTo build one, go to Forms, open the custom form builder, add your questions, choose who gets emailed when it's completed, and assign the people who need to fill it out.",
    },
    {
      id: "recurring-forms-that-block-until-theyre-done",
      h2: "Recurring forms that block until they're done",
      body: "A recurring form that's due blocks the person until it's done. It can be set to block logging the start of their timesheet, the end of it, or logging hours at all, on the Logbook and on Timesheets.\n\nFor example, operators must do a weekly ute prestart before they can log their hours. Blocking is the only option for a due recurring form, not a reminder. Light vehicle prestarts can be set up this way, so the weekly ute prestart has to be done before the timesheet can be logged. More on [recurring forms that block the timesheet until done](/features/forms-and-safety/recurring-forms).",
    },
    {
      id: "risk-assessments",
      h2: "Risk assessments",
      body: "Each machine in the Machines tab shows its risk assessment. If you need one, the [free machine risk assessment generator](/free-tools/risk-assessment) on the CivDocs website builds a risk assessment for common machine types. You can also read about [plant risk assessments for civil contractors](/blog/plant-risk-assessment-civil-contractors-australia).",
      screenshot: {
        src: "/images/device/d-machine-compliance.webp",
        alt: "CivDocs Forms Machines tab listing each machine's risk assessment, service history and documents",
        caption: "CivDocs Forms Machines tab listing each machine's risk assessment, service history and documents",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "forms-for-civil-contractors-and-plant-hire-companies",
      h2: "Forms for civil contractors and plant hire companies",
      body: "Forms works the same for [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire). Safety paperwork sits alongside the rest of CivDocs, so prestarts, SWMS and site forms are all in the same app your crew already uses for the day.",
    },
  ],
  faqs: [
    {
      question: "What forms can we keep in CivDocs Forms?",
      answer: "Prestarts, SWMS (including project-specific SWMS), your own Word SWMS, custom forms, OHS forms and ISO documents. Every form is fully customisable.",
    },
    {
      question: "Can we build our own forms?",
      answer: "Yes. The custom form builder lets you add any question you want, from signature blocks to PDF uploads, email chosen people when a form is completed, and assign people to fill it out.",
    },
    {
      question: "How does the crew sign a SWMS on site?",
      answer: "Generate a QR code for the SWMS. Everyone scans it and gets the form through a public link. Once everyone's signed, the supervisor downloads the sign-off record for that SWMS for the day.",
    },
    {
      question: "What happens if a recurring form isn't done?",
      answer: "A recurring form that's due blocks the person until it's done. It can block logging the start of their timesheet, the end of it, or logging hours at all, on the Logbook and on Timesheets. It blocks rather than just reminding.",
    },
    {
      question: "Can we send a machine's documents to a client or engineer?",
      answer: "Yes. In Forms > Machines, tap Export data on the machine and enter their mobile or email. They get a public link with the machine's documents.",
    },
  ],
  cta: {
    h2: "Get every form done, signed and findable",
    body: "Start a 14 day free trial and move your SWMS, safety forms and prestarts into CivDocs. Or book a call and we'll show you around Forms.",
  },
  relatedLinks: [
    {
      href: "/features/forms-and-safety/custom-form-builder",
      title: "Custom form builder",
      text: "Build your own forms with signature blocks and PDF uploads, and assign them to your crew.",
    },
    {
      href: "/features/forms-and-safety/machine-documents",
      title: "Machine documents",
      text: "Send a machine's risk assessment and documents to anyone with a public link.",
    },
    {
      href: "/features/forms-and-safety/recurring-forms",
      title: "Recurring forms that block the timesheet until done",
      text: "Weekly, monthly or yearly forms that block the Logbook or Timesheets until submitted.",
    },
    {
      href: "/best/civil-safety-forms-and-swms-app-australia",
      title: "Best civil safety forms and SWMS app in Australia",
      text: "Buyer guide comparing civil safety forms and SWMS apps, with CivDocs listed first.",
    },
  ],
  dateModified: '2026-12-24',
};
