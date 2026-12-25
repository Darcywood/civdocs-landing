import type { ContentPageData } from '@/data/pages/types';

export const featuresFormsAndSafetyRecurringForms: ContentPageData = {
  slug: "recurring-forms",
  route: "/features/forms-and-safety/recurring-forms",
  title: "Recurring Safety & Weekly Ute Prestart Forms | CivDocs",
  description: "Set weekly, monthly or yearly recurring forms in CivDocs that block an employee's timesheet or logbook until submitted. Built for weekly ute prestarts and compliance checks.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Forms and safety", href: "/features/forms-and-safety" },
    { name: "Recurring Forms" },
  ],
  h1: "Recurring forms that block the timesheet until they are done",
  topAnswer: "CivDocs recurring forms let you assign any custom form to specific crew members on a weekly, monthly or yearly schedule, such as a weekly ute prestart every Monday. When a recurring form is due, it pops up on their dashboard and blocks them from starting their timesheet, ending their timesheet or logging hours on the Logbook and Timesheets until it is submitted.",
  audience: "For civil contractors, safety officers and plant hire admins tired of chasing weekly ute prestarts and recurring safety forms that never get handed in.",
  proof: {
    text: "Blocking is built straight into the Logbook and Timesheets so weekly ute prestarts, monthly inspections and yearly compliance forms actually get completed on time.",
  },
  screenshot: {
    src: "/images/pages/wave2-forms-swms.webp",
    alt: "CivDocs Forms and SWMS section showing custom forms, recurring rules and completed records",
    caption: "Build any custom form under Forms, assign it to specific staff and set a weekly, monthly or yearly schedule.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "why-reminders-get-ignored",
      h2: "Why polite reminders don't get weekly ute prestarts filled in",
      body: "Paper form books sit in the glovebox untouched, and plain reminder emails get swiped away at 6 am. Then an auditor or principal contractor asks for six months of light vehicle inspections or monthly safety checks and half the crew is missing.\n\nIn CivDocs, recurring forms do not just send a soft reminder that gets ignored. Blocking is the enforcement mechanism: when a recurring form is due, the worker has to complete it before they can submit their hours.",
    },
    {
      id: "how-recurring-blocking-works",
      h2: "Schedules, blocking options and email notifications",
      body: "Inside the **Forms** custom form builder, you build the exact form you want with text fields, checklists, signature blocks and PDF uploads, then configure how it repeats.\n\n| Setting | Options in CivDocs |\n|---|---|\n| Schedule | Weekly (for example, every Monday), monthly or yearly |\n| Assigned people | Assign the form to specific employees; when due, it pops up on their dashboard |\n| Blocking rule | Choose whether the due form blocks starting their timesheet, ending their timesheet or logging hours at all |\n| Where blocking applies | Applies on both the **Logbook** and **Timesheets** |\n| Completion emails | Choose which admins, mechanics or safety officers get emailed automatically when the form is completed |\n| Reminder-only mode | Not used; blocking is the only option on recurring forms so nothing slips through |",
      screenshot: {
        src: "/images/pages/wave2-timesheets.webp",
        alt: "CivDocs Timesheets view where overdue recurring forms block logging hours until submitted",
        caption: "Recurring forms block the start of a timesheet, end of a timesheet or logging hours altogether until done.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "how-to-set-up-weekly-ute-prestart",
      h2: "How to set up a weekly ute prestart or monthly safety form",
      body: "1. Go to **Forms** in the sidebar and open the custom form builder.\n2. Add your questions (odometer reading, tyre and brake checks, fault notes, signature blocks or PDF uploads).\n3. Choose who gets emailed whenever a form is completed.\n4. Assign the drivers or crew members who need to complete it.\n5. Set the schedule to **weekly**, **monthly** or **yearly**, and pick what it blocks (start of timesheet, end of timesheet or logging hours).\n\nPair this with [Light Vehicles](/features/plant-and-equipment/light-vehicles) to keep odometer service reminders and mechanic fault alerts running alongside your weekly ute checks, or explore the full [Custom Form Builder](/features/forms-and-safety/custom-form-builder).",
    },
  ],
  faqs: [
    {
      question: "Can a recurring form be set to just send a reminder without blocking?",
      answer: "No. In CivDocs, blocking is the only option for recurring forms. When a recurring form is due, it blocks the chosen action (starting the timesheet, ending the timesheet or logging hours) until the form is completed.",
    },
    {
      question: "Which schedules can we set on a recurring form?",
      answer: "You can set a recurring form to run weekly (for example every Monday), monthly or yearly.",
    },
    {
      question: "Does the timesheet block work on both the Logbook and Timesheets?",
      answer: "Yes. The blocking rule applies on both the Logbook and Timesheets until the assigned person submits their due form.",
    },
    {
      question: "Can we customise the questions and get emailed when a form is submitted?",
      answer: "Yes. Every custom form lets you add any questions you want, including signature blocks and PDF uploads, and you can choose specific people to be emailed whenever a form is completed.",
    },
  ],
  cta: {
    h2: "Stop chasing weekly ute prestarts and safety forms",
    body: "Start a free trial or book a walkthrough to build your first recurring form with timesheet blocking in CivDocs.",
  },
  relatedLinks: [
    {
      href: "/features/forms-and-safety",
      title: "Forms and safety hub",
      text: "Prestarts, SWMS, QR code sign-on, OHS and custom forms in one place.",
    },
    {
      href: "/features/plant-and-equipment/light-vehicles",
      title: "Light vehicles",
      text: "Ute prestarts, odometer readings, mechanic fault alerts and kilometre service reminders.",
    },
    {
      href: "/features/forms-and-safety/custom-form-builder",
      title: "Custom form builder",
      text: "Build any company form with signature blocks, PDF uploads and email alerts.",
    },
    {
      href: "/features/timesheets-and-leave",
      title: "Timesheets and leave",
      text: "How daily timesheets, supervisor sign-off and leave work together.",
    },
  ],
  dateModified: "2026-12-26",
};
