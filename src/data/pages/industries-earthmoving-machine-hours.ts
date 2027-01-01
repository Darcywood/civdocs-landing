import type { ContentPageData } from '@/data/pages/types';

export const industriesEarthmovingMachineHours: ContentPageData = {
  slug: "machine-hours",
  route: "/industries/earthmoving/machine-hours",
  title: "Excavator Hour Tracking App: Machine Hours from Prestarts to Project Costs | CivDocs",
  description: "CivDocs tracks excavator and machine hours for earthmoving crews. Machine hours go in on the prestart, are checked against the last prestart, and show up in the site diary with the operator's name, ready for the project costs.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Earthmoving", href: "/industries/earthmoving" },
    { name: "Machine hours" },
  ],
  h1: "Excavator hour tracking app for earthmoving crews",
  topAnswer: "CivDocs works as an excavator hour tracking app for earthmoving crews. Machine hours are entered on the prestart and checked against the last prestart for that machine. The machine then shows up in the site diary with the operator's name and hours, and on projects the cost goes onto the project at the rate the supervisor and admin set.",
  audience: "For earthmoving and excavation contractors who need excavator and machine hours recorded every day and costed to the right project.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/device/m-prestart-step1.webp",
    alt: "CivDocs prestart on a phone with excavator machine hours entered",
    caption: "CivDocs prestart on a phone with excavator machine hours entered",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "machine-hours-written-on-paper-or-not-written-down-at-all",
      h2: "Machine hours written on paper, or not written down at all",
      body: "On earthworks, machine hours decide servicing, project costs and what gets charged. When they're written on a paper sheet in the cab, or passed on by phone at the end of the week, hours go missing and nobody notices a reading that doesn't add up.\n\nIn CivDocs the hours go in at the start of the day, on the prestart, and they flow through to the site diary and the project from there.",
    },
    {
      id: "machine-hours-on-the-prestart",
      h2: "Machine hours on the prestart",
      body: "Operators work through a 3-step prestart checklist, and it has to be done in one go. There's no saving halfway and coming back.\n\n1. **Details.** Operator name and company name are auto-filled. The operator selects the machine (the whole fleet is listed) and the job they're working on, and enters machine hours.\n2. **Checklist.** About 19 standard checklist items, each marked OK, N/A or Fault. A photo or note can be added to any item.\n3. **Sign off.** Name is auto-filled, and the signature is auto-filled after they've signed the first time.\n\nThe hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks if they're sure they want to overwrite it. More on the checklist is on the [prestart app](/features/prestarts) page.",
    },
    {
      id: "from-the-prestart-to-the-site-diary",
      h2: "From the prestart to the site diary",
      body: "When an operator does their prestart, it grabs their name and the machine, so the machine shows up in the [site diary](/features/site-diary) already filled in with the operator's name and hours. The supervisor or admin just selects which costs they want and can change any hours if needed.\n\nOn civil contractor projects, when an employee does a prestart and selects the project and project scope, it comes up in the site diary for the supervisor. The hours are assigned to the project automatically, and the site diary just flags it for the supervisor.",
      screenshot: {
        src: "/images/device/m-site-diary-day.webp",
        alt: "CivDocs site diary on a phone showing the day's plant, operators and machine hours",
        caption: "CivDocs site diary on a phone showing the day's plant, operators and machine hours",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "how-machine-hours-become-project-costs",
      h2: "How machine hours become project costs",
      body: "The prestart locks that machine's hourly rate to the job. When the operator logs their hours for the day, the cost goes to that job. On projects, it goes onto the project at the day rate or whatever rate the supervisor and admin set.\n\nEach machine has a day rate or an hourly rate set up. When it's added to the site diary, you choose whether to use the hourly or the day rate.\n\n| Step | What happens to the hours |\n|---|---|\n| Prestart, step 1 | Machine hours entered and checked against the last prestart for that machine |\n| Prestart submitted | The prestart locks that machine's hourly rate to the job |\n| Site diary | The machine shows up with the operator's name and hours, and the supervisor can change hours if needed |\n| Project costs | On projects, the cost goes onto the project at the day rate or the rate the supervisor and admin set |\n\nSee how this fits into the rest of the project on [civil contractor job cost tracking](/civil-contractors/job-cost-tracking).",
    },
    {
      id: "hours-servicing-and-faults-on-each-machine",
      h2: "Hours, servicing and faults on each machine",
      body: "Each machine's page in [plant and equipment](/features/plant-and-equipment) shows its prestart history, faults, service reminders and hours. Service reminder intervals can be set, for example 100 hours before a machine is due for a service, and everyone on the email list gets an email saying it's coming up. A fault raised on a prestart notifies the mechanic straight away and shows on the dashboard. See [plant service reminders](/features/plant-and-equipment/service-reminders).\n\nAdmins can also set up [custom prestarts by machine type](/features/prestarts/custom-prestarts-by-machine-type), with different prestarts for about 20 machine types, like excavators, rollers, loaders and dozers.",
      screenshot: {
        src: "/images/device/d-machine-profile.webp",
        alt: "CivDocs machine page showing current hours, next service and faults",
        caption: "CivDocs machine page showing current hours, next service and faults",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "changing-machines-during-the-day",
      h2: "Changing machines during the day",
      body: "In civil contractor view, employees go into Forms and do as many prestarts as needed when they change machines or jobs. In plant hire view, the operator taps Add job, then does a new prestart, or just logs labour hours, or uses the one prestart for the day.\n\nMachine hours are one part of [earthmoving software for earthmoving and excavation contractors](/industries/earthmoving), alongside [truck loads](/industries/earthmoving/truck-loads) and the [earthworks site diary](/industries/earthmoving/site-diary).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs track excavator hours?",
      answer: "Machine hours are entered on the prestart, in step 1, when the operator selects the machine and the job. The hours are checked against the last prestart for that machine, and the machine shows up in the site diary with the operator's name and hours.",
    },
    {
      question: "What happens if the machine hours are entered wrong?",
      answer: "The hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks if they're sure they want to overwrite it. The supervisor or admin can also change hours in the site diary if needed.",
    },
    {
      question: "How do machine hours get costed to a project?",
      answer: "The prestart locks that machine's hourly rate to the job. On projects, the cost goes onto the project at the day rate or whatever rate the supervisor and admin set.",
    },
    {
      question: "Can a machine be charged at a day rate instead of hourly?",
      answer: "Yes. Each machine has a day rate or an hourly rate set up, and when it's added to the site diary, you choose whether to use the hourly or the day rate.",
    },
    {
      question: "Do machine hours feed service reminders?",
      answer: "Each machine's page shows its prestart history, faults, service reminders and hours. Service reminder intervals can be set, for example 100 hours before a machine is due for a service, and everyone on the email list gets an email.",
    },
    {
      question: "Can an operator do more than one prestart in a day?",
      answer: "Yes. In civil contractor view, go into Forms and do as many prestarts as needed. In plant hire view, tap Add job, then do a new prestart.",
    },
  ],
  cta: {
    h2: "Get machine hours recorded on the prestart, every day",
    body: "Start a 14 day free trial and see machine hours flow from the prestart to the site diary and the project. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
