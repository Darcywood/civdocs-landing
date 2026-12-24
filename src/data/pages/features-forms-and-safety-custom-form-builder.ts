import type { ContentPageData } from '@/data/pages/types';

export const featuresFormsAndSafetyCustomFormBuilder: ContentPageData = {
  slug: "custom-form-builder",
  route: "/features/forms-and-safety/custom-form-builder",
  title: "Construction Custom Form Builder: Signatures and PDF Uploads | CivDocs",
  description: "Build your own forms in CivDocs with any question you want, from signature blocks to PDF uploads. Email chosen people when a form is completed, and assign people to fill it out.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Forms and safety", href: "/features/forms-and-safety" },
    { name: "Custom form builder" },
  ],
  h1: "Custom form builder for construction forms, signatures and PDF uploads",
  topAnswer: "The CivDocs custom form builder lets civil contractors and plant hire companies build their own forms, with any question they want, from signature blocks to PDF uploads. You can email chosen people when a form is completed, and assign certain people to fill out a form, which then pops up on their dashboard.",
  audience: "For Australian civil contractors and plant hire companies with their own forms that don't fit a standard template.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: {
    src: "/images/pages/wave2-forms-swms.webp",
    alt: "CivDocs Forms screen with Plant and Equipment, WHS, Compliance, Requests and Approvals, and More forms tabs",
    caption: "CivDocs Forms, where company forms including SWMS and custom forms are kept.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "forms-that-never-got-handed-in",
      h2: "Forms that never got handed in",
      body: "Paper form books floated around in the ute, and forms never got handed in. Every time an auditor or client asked for the paperwork, it was a scramble.\n\nThe custom form builder sits in [forms and safety](/features/forms-and-safety), next to SWMS, OHS and ISO forms, so your own forms live in the same place as everything else.",
    },
    {
      id: "what-you-can-build",
      h2: "What you can build",
      body: "Build anything you want. Add any question you want, from signature blocks to PDF uploads. Every form in CivDocs is fully customisable, including OHS forms and ISO documents.\n\n| Custom form builder feature | What it does |\n|---|---|\n| Questions | Add any question you want, from signature blocks to PDF uploads |\n| Emails on completion | Email chosen people when a form is completed |\n| Assigning people | Assign certain people to fill out a form. It pops up on their dashboard |\n| Recurring forms | Set someone to do a form weekly (for example every Monday), monthly or yearly |",
    },
    {
      id: "how-to-build-a-custom-form",
      h2: "How to build a custom form",
      body: "1. Go to Forms and open the custom form builder.\n2. Add your questions (text, signature blocks, PDF uploads and so on).\n3. Choose who gets emailed when it's completed.\n4. Assign the people who need to fill it out.\n5. For a recurring form, set weekly, monthly or yearly, and choose what it blocks (start of timesheet, end of timesheet, or logging hours).",
    },
    {
      id: "forms-that-pop-up-on-the-dashboard",
      h2: "Forms that pop up on the dashboard",
      body: "When you assign certain people to fill out a form, it pops up on their dashboard. So the person who needs to fill it out sees it where they start their day.",
      screenshot: {
        src: "/images/pages/features-dashboard.webp",
        alt: "CivDocs owner dashboard showing Ready to claim, Ready to invoice, forecast to claim and jobs over budget",
        caption: "The CivDocs dashboard, where assigned work shows at the start of the day.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "recurring-forms",
      h2: "Recurring forms",
      body: "Recurring forms can be set weekly, monthly or yearly. A recurring form that's due blocks the person until it's done. It can be set to block logging the start of their timesheet, the end of it, or logging hours at all, on the Logbook and on Timesheets. For example, operators must do a weekly ute prestart before they can log their hours. Blocking is the only option, not a reminder.",
    },
    {
      id: "where-completed-forms-show",
      h2: "Where completed forms show",
      body: "Each employee's page under Settings > Employees shows every prestart and custom form they've completed, alongside their tickets and licences and upcoming leave.",
    },
    {
      id: "custom-forms-for-civil-and-plant-hire-crews",
      h2: "Custom forms for civil and plant hire crews",
      body: "Forms is the same in civil contractor and plant hire view modes, so custom forms work for [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire). SWMS can be signed on site with [QR code SWMS sign-on](/features/forms-and-safety/qr-code-swms-sign-on), and [prestarts](/features/prestarts) sit in Forms too.",
    },
  ],
  faqs: [
    {
      question: "Can we build our own forms in CivDocs?",
      answer: "Yes. The custom form builder lets you add any question you want, from signature blocks to PDF uploads.",
    },
    {
      question: "Can people be emailed when a form is completed?",
      answer: "Yes. You can email chosen people when a form is completed.",
    },
    {
      question: "How do we get someone to fill out a form?",
      answer: "Assign certain people to fill out a form. It pops up on their dashboard.",
    },
    {
      question: "Can a custom form be recurring?",
      answer: "Yes. Set someone to do a form weekly (for example every Monday), monthly or yearly. A recurring form that's due blocks the person until it's done.",
    },
    {
      question: "What happens if a recurring form isn't done?",
      answer: "It blocks the person until it's done. It can block logging the start of their timesheet, the end of it, or logging hours at all, on the Logbook and on Timesheets.",
    },
    {
      question: "Where can we see the forms an employee has completed?",
      answer: "On each employee's page under Settings > Employees, which shows every prestart and custom form they've completed.",
    },
  ],
  cta: {
    h2: "Build the forms your business actually uses",
    body: "Start a 14 day free trial and build your own forms in CivDocs, with signatures, PDF uploads and assigned people. Or book a call and we'll show you the form builder.",
  },
  dateModified: '2026-12-24',
};
