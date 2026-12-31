import type { ContentPageData } from '@/data/pages/types';

export const featuresPrestartsMachineHoursCheck: ContentPageData = {
  slug: "machine-hours-check",
  route: "/features/prestarts/machine-hours-check",
  title: "Machine Hour Meter Tracking from Daily Prestarts | CivDocs",
  description: "On step 1 of a CivDocs prestart, the operator enters machine hours. The hours are checked against the last prestart for that machine, and if they go backwards or jump way up, a pop-up asks if they're sure.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Prestarts", href: "/features/prestarts" },
    { name: "Machine hours check" },
  ],
  h1: "Machine hours checked against the last prestart",
  topAnswer: "On the first step of a CivDocs prestart, the operator selects the machine and the job and enters the machine hours. Those hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks if they're sure they want to overwrite it, so a mistyped hour meter reading gets caught.",
  audience: "For Australian plant hire companies and civil contractors who rely on hour meter readings for servicing and costs.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/device/m-prestart-step1.webp",
    alt: "CivDocs prestart step 1 on a phone where machine hours are checked against the last prestart",
    caption: "CivDocs prestart step 1 on a phone where machine hours are checked against the last prestart",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "hour-meter-readings-that-went-backwards",
      h2: "Hour meter readings that went backwards",
      body: "Hour meter readings get written down at the start of the day, and a mistyped number can throw out service timing and machine records. CivDocs checks the reading as it's entered, as part of the prestart the operator already does.",
    },
    {
      id: "where-machine-hours-are-entered",
      h2: "Where machine hours are entered",
      body: "CivDocs [prestarts](/features/prestarts) are a 3-step checklist that has to be done in one go. There's no saving halfway and coming back.\n\n| Prestart step | What happens |\n|---|---|\n| Step 1: Details | Operator name and company name are auto-filled. Select the machine (the whole fleet is listed) and the job they're working on. Enter machine hours |\n| Step 2: Checklist | About 19 standard checklist items, each marked OK, N/A or Fault, with a photo or note on any item |\n| Step 3: Sign off | Name is auto-filled. Signature is auto-filled after they've signed the first time |",
    },
    {
      id: "the-check-against-the-last-prestart",
      h2: "The check against the last prestart",
      body: "Hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks if they're sure they want to overwrite it. Then the operator taps Next to go to step 2.",
      screenshot: {
        src: "/images/device/d-machine-profile.webp",
        alt: "CivDocs machine page for GRD-019 showing current hours and next service due",
        caption: "CivDocs machine page for GRD-019 showing current hours and next service due",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "where-the-machines-hours-show",
      h2: "Where the machine's hours show",
      body: "Each machine's page in [plant and equipment](/features/plant-and-equipment) shows its prestart history, faults, service reminders and hours, with its [service history](/features/plant-and-equipment/service-history) and [maintenance](/features/plant-and-equipment/maintenance) kept separately. Service reminder emails go out before a machine is due for a service. See [service reminders](/features/plant-and-equipment/service-reminders).",
    },
    {
      id: "machine-hours-and-the-job",
      h2: "Machine hours and the job",
      body: "The prestart locks that machine's hourly rate to the job. When the operator logs their hours for the day, the cost goes to that job. On projects, it goes onto the project at the day rate or whatever rate the supervisor and admin set. See the [logbook](/features/logbook) for logging hours after the prestart.",
    },
    {
      id: "custom-prestarts-still-start-with-the-machine",
      h2: "Custom prestarts still start with the machine",
      body: "Admins can edit the standard items or build their own custom prestart forms, with different prestarts for different machine types. See [custom prestarts by machine type](/features/prestarts/custom-prestarts-by-machine-type) and [fault reporting](/features/prestarts/fault-reporting).",
    },
    {
      id: "machine-hours-for-plant-hire-and-civil-crews",
      h2: "Machine hours for plant hire and civil crews",
      body: "Prestarts work for [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors). In civil contractor view mode, operators go into Forms and do as many prestarts as needed. For more on digital prestarts, read [digital prestarts for civil contractors](/blog/digital-prestarts-civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "Where are machine hours entered in CivDocs?",
      answer: "On step 1 of the prestart. The operator selects the machine and the job they're working on, then enters machine hours.",
    },
    {
      question: "What happens if the machine hours are wrong?",
      answer: "Hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks if they're sure they want to overwrite it.",
    },
    {
      question: "Can a prestart be saved halfway and finished later?",
      answer: "No. The 3-step checklist has to be done in one go.",
    },
    {
      question: "Where can we see a machine's hours?",
      answer: "On that machine's page in Plant, which shows its prestart history, faults, service reminders and hours.",
    },
    {
      question: "How do machine hours link to the job?",
      answer: "The prestart locks that machine's hourly rate to the job. When the operator logs their hours for the day, the cost goes to that job. On projects, it goes onto the project at the day rate or whatever rate the supervisor and admin set.",
    },
  ],
  cta: {
    h2: "Catch mistyped hour meter readings on the prestart",
    body: "Start a 14 day free trial and have your operators' machine hours checked against the last prestart. Or book a call and we'll show you how prestarts work.",
  },
  dateModified: '2026-12-24',
};
