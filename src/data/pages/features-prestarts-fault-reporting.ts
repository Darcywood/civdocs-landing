import type { ContentPageData } from '@/data/pages/types';

export const featuresPrestartsFaultReporting: ContentPageData = {
  slug: "fault-reporting",
  route: "/features/prestarts/fault-reporting",
  title: "Plant Fault Reporting App: Faults from Prestarts to the Mechanic | CivDocs",
  description: "Report plant faults from the prestart on the operator's phone. In CivDocs the mechanic is notified straight away, the fault stays on the dashboard until it's fixed, and you can make a photo and note compulsory.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Prestarts", href: "/features/prestarts" },
    { name: "Fault reporting" },
  ],
  h1: "Plant fault reporting that gets faults to the mechanic straight away",
  topAnswer: "CivDocs plant fault reporting starts in the prestart. When an operator marks a checklist item as Fault, the mechanic is notified straight away, and the fault shows on the main dashboard and on that machine's dashboard until the mechanic or an admin marks it fixed.",
  audience: "For Australian plant hire companies and civil contractors who need machine faults fixed before they turn into downtime.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/pages/wave2-faults.webp",
    alt: "CivDocs prestart checklist with Tyre pressure marked Fault and the other items marked OK",
    caption: "A completed prestart with Tyre pressure marked Fault.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "faults-that-never-made-it-out-of-the-cab",
      h2: "Faults that never made it out of the cab",
      body: "A fault written in a paper prestart book sits in the cab. It might not reach the mechanic until the machine breaks down, or until the book comes back to the office. Even when a fault did get reported, it often came with no photo or detail, so the mechanic didn't know what he was walking into.\n\nCivDocs moves fault reporting into the prestart the operator already does each morning. The fault is logged where it's found, and the people who fix it hear about it straight away.",
    },
    {
      id: "how-a-fault-is-reported-in-a-prestart",
      h2: "How a fault is reported in a prestart",
      body: "CivDocs [prestarts](/features/prestarts) are a 3-step checklist on the operator's phone, and it has to be done in one go.\n\n1. **Details.** The operator picks the machine and the job and enters the machine hours. The hours are checked against the last prestart for that machine.\n2. **Checklist.** There are about 19 standard checklist items. Each one is marked OK, N/A or Fault, and a photo or note can be added to any item.\n3. **Sign off.** The operator's name and signature are filled in, then the prestart is submitted.\n\nIf anything on the checklist is marked Fault, that's the fault report.\n\n| Checklist answer | What it means |\n|---|---|\n| OK | The item is fine |\n| N/A | The item doesn't apply to this machine |\n| Fault | The item has a problem. The mechanic is notified, and the fault shows on the dashboard until it's fixed |",
    },
    {
      id: "what-happens-after-a-fault-is-marked",
      h2: "What happens after a fault is marked",
      body: "There's one level of fault in CivDocs. Once an item is marked Fault:\n\n- the mechanic is notified straight away\n- the fault shows on the main dashboard and on that machine's dashboard, so it gets fixed before it gets worse\n- the mechanic or an admin marks the fault as fixed, which clears it from the dashboard and everywhere else it shows\n\nAdmins can deal with a fault straight from the [owner dashboard](/features/dashboard), without leaving the page. The dashboard lists services due and open faults together, so the morning check shows which machines are overdue for a service and which have faults from prestarts.",
      screenshot: {
        src: "/images/pages/features-dashboard-lower.webp",
        alt: "CivDocs dashboard showing services due for GRD-019 and Ute-01 TC, with Manage Fleet and overdue flags",
        caption: "Services due and overdue machines stay on the dashboard until they are dealt with.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "make-a-photo-and-note-compulsory-on-faults",
      h2: "Make a photo and note compulsory on faults",
      body: "In Plant and Equipment Settings there's a toggle called Require a note and photo for a failed check. When it's on, an item marked Fault needs a note and a photo before the prestart can be submitted. That way the mechanic knows what he's walking into before he gets to the machine.\n\nTo turn it on, go to Plant and Equipment Settings, open Pre-starts, and switch the toggle on. There's a separate toggle to require machine photos with every prestart.",
    },
    {
      id: "faults-on-utes-and-light-vehicles",
      h2: "Faults on utes and light vehicles",
      body: "Light vehicles have prestarts too, and the driver enters the odometer reading on the prestart. A fault on a ute works the same as on a machine: it alerts the mechanic and shows on the dashboard until it's fixed. Before this, faults on utes often went unreported until the ute broke down.\n\nA weekly ute prestart can also be set up as a recurring form in [forms and safety](/features/forms-and-safety) that blocks the timesheet until it's done.",
    },
    {
      id: "where-faults-show-up-on-the-machine",
      h2: "Where faults show up on the machine",
      body: "Each machine's page in [plant and equipment](/features/plant-and-equipment) shows its prestart history, faults, service reminders and hours, with its [service history](/features/plant-and-equipment/service-history) and [maintenance](/features/plant-and-equipment/maintenance) kept separately. So a machine's faults sit with the rest of its history.\n\nIn plant hire view mode, completed prestarts also show in the [logbook](/features/logbook).",
    },
    {
      id: "fault-reporting-for-plant-hire-and-civil-crews",
      h2: "Fault reporting for plant hire and civil crews",
      body: "Fault reporting works the same for [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors). In civil contractor view mode, operators do their prestarts from Forms, as many as needed. For more on why digital prestarts matter on civil sites, read [digital prestarts for civil contractors](/blog/digital-prestarts-civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "What happens when an operator reports a fault on a CivDocs prestart?",
      answer: "The mechanic is notified straight away, and the fault shows on the main dashboard and on that machine's dashboard. It stays there until the mechanic or an admin marks it as fixed.",
    },
    {
      question: "Can we make operators add a photo when they report a fault?",
      answer: "Yes. In Plant and Equipment Settings there's a toggle called Require a note and photo for a failed check. When it's on, an item marked Fault needs a note and a photo before the prestart can be submitted.",
    },
    {
      question: "Who can mark a fault as fixed?",
      answer: "The mechanic or an admin marks the fault as fixed. That clears it from the dashboard and everywhere else it shows.",
    },
    {
      question: "Are there different levels of fault in CivDocs?",
      answer: "No. There's one level of fault. Any checklist item marked Fault notifies the mechanic and shows on the dashboard until it's fixed.",
    },
    {
      question: "Do faults on utes get reported the same way?",
      answer: "Yes. Light vehicles have prestarts, and a fault on a light vehicle alerts the mechanic and shows on the dashboard until it's fixed, the same as on a machine.",
    },
    {
      question: "Where can I see a machine's past faults?",
      answer: "On that machine's page in Plant, which shows its prestart history, faults, service reminders and hours, along with its service and maintenance history.",
    },
  ],
  cta: {
    h2: "Stop faults sitting in a paper prestart book",
    body: "Start a 14 day free trial and have faults from your operators' prestarts going straight to your mechanic. Or book a call and we'll show you how it works.",
  },
  dateModified: '2026-12-24',
};
