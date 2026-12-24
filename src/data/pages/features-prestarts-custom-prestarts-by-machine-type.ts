import type { ContentPageData } from '@/data/pages/types';

export const featuresPrestartsCustomPrestartsByMachineType: ContentPageData = {
  slug: "custom-prestarts-by-machine-type",
  route: "/features/prestarts/custom-prestarts-by-machine-type",
  title: "Custom Prestart Checklist by Machine Type: Excavators, Rollers | CivDocs",
  description: "Set up custom prestart templates for each machine type in CivDocs, such as excavators, rollers, loaders, dozers and graders. Edit the standard checklist items or build your own prestart forms.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Prestarts", href: "/features/prestarts" },
    { name: "Custom prestarts by machine type" },
  ],
  h1: "Custom prestart checklists for each machine type, from excavators to rollers",
  topAnswer: "CivDocs lets admins set up custom prestart templates for each machine type, so an excavator gets excavator checks and a roller gets roller checks. Admins can edit the standard checklist items or build their own prestart forms, and there are about 20 machine types to choose from, including graders, excavators, rollers, loaders and dozers.",
  audience: "For Australian plant hire companies and civil contractors running mixed fleets.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: {
    src: "/images/pages/wave2-custom-prestarts.webp",
    alt: "CivDocs Plant and equipment settings showing custom pre-start templates for Grader, Excavator and Trucks, plus machine photo and failed check toggles",
    caption: "Custom pre-start templates for each machine type in Plant and equipment settings.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "why-one-prestart-doesnt-suit-every-machine",
      h2: "Why one prestart doesn't suit every machine",
      body: "A roller, a loader, a dozer and an excavator don't all need the same checks. With CivDocs, admins can give each machine type its own prestart, so the operator works through checks set up for that type of machine.",
    },
    {
      id: "custom-pre-start-templates-in-plant-and-equipment-settings",
      h2: "Custom pre-start templates in Plant and equipment settings",
      body: "Custom prestart templates live in Plant and equipment settings, under Pre-starts. The screen lists each machine type with its template, marked Draft or Live, and has a New template for a machine type button. Only templates that are Live are in use.\n\n- Admins can edit the standard items or build their own custom prestart forms.\n- Different prestarts can be set up for different machine types.\n- There are about 20 machine types, like graders, excavators, rollers, loaders and dozers.\n\n| Example machine type | Prestart |\n|---|---|\n| Excavator | Its own custom prestart template, or the standard CivDocs prestart |\n| Roller | Its own custom prestart template, or the standard CivDocs prestart |\n| Loader | Its own custom prestart template, or the standard CivDocs prestart |\n| Dozer | Its own custom prestart template, or the standard CivDocs prestart |\n| Grader | Its own custom prestart template, or the standard CivDocs prestart |\n\nAny machine type without its own published template keeps the standard CivDocs prestart.",
      screenshot: {
        src: "/images/pages/features-prestarts-detail.webp",
        alt: "Completed CivDocs prestart checklist for Hire 140M showing inspection items marked OK, with Download and Share buttons",
        caption: "A completed prestart checklist, with each item marked OK, N/A or Fault.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "what-stays-the-same-on-every-prestart",
      h2: "What stays the same on every prestart",
      body: "Whatever template a machine uses, CivDocs [prestarts](/features/prestarts) follow the same 3 steps on the operator's phone:\n\n1. **Details.** Operator and company are auto-filled. The operator picks the machine and the job and enters the machine hours, which are checked against the last prestart for that machine.\n2. **Checklist.** Each item is marked OK, N/A or Fault, and a photo or note can be added to any item.\n3. **Sign off.** The name and signature are filled in.\n\nA fault on any template notifies the mechanic straight away. See [plant fault reporting](/features/prestarts/fault-reporting) for how faults are tracked until they're fixed.",
    },
    {
      id: "other-prestart-settings-on-the-same-screen",
      h2: "Other prestart settings on the same screen",
      body: "Under the templates, Plant and equipment settings has two toggles:\n\n- **Require machine photos.** Operators must take photos of the machine, such as the hour meter, before they can finish the checklist step. Photos are included on the prestart report.\n- **Require a note and photo for a failed check.** When an item fails its inspection, the operator must add a note and a photo before they can continue.",
    },
    {
      id: "custom-prestarts-across-the-fleet",
      h2: "Custom prestarts across the fleet",
      body: "Light vehicles have their own prestarts, with the odometer reading entered on the prestart. For combos, a set of plant that goes out together, picking a pre-made combo brings up a prestart for each item in the combo, and all of them are required.\n\nOnce submitted, a prestart opens in the PDF viewer and shows in the [logbook](/features/logbook) (plant hire view mode), in [forms and safety](/features/forms-and-safety), and on that machine's page in [plant and equipment](/features/plant-and-equipment).",
    },
    {
      id: "for-plant-hire-and-civil-contractors",
      h2: "For plant hire and civil contractors",
      body: "Custom prestarts suit [plant hire companies](/plant-hire) with mixed fleets out on clients' jobs, and [civil contractors](/civil-contractors) running their own machines on projects. If you need a risk assessment for a machine type, the [free machine risk assessment generator](/free-tools/risk-assessment) can help.",
    },
  ],
  faqs: [
    {
      question: "Can we have a different prestart checklist for each machine type?",
      answer: "Yes. Admins can set up custom prestart templates for different machine types in Plant and equipment settings. There are about 20 machine types, like graders, excavators, rollers, loaders and dozers.",
    },
    {
      question: "Can we edit the standard prestart items?",
      answer: "Yes. Admins can edit the standard items or build their own custom prestart forms.",
    },
    {
      question: "What happens to a machine type without its own template?",
      answer: "It keeps the standard CivDocs prestart, which has about 19 standard checklist items.",
    },
    {
      question: "Can we require photos with the prestart?",
      answer: "Yes. The Require machine photos toggle makes operators take photos of the machine, such as the hour meter, before they can finish the checklist step. The photos are included on the prestart report.",
    },
    {
      question: "Does a custom prestart still report faults to the mechanic?",
      answer: "Yes. On any prestart, an item marked Fault notifies the mechanic straight away and shows on the dashboard until the mechanic or an admin marks it fixed.",
    },
  ],
  cta: {
    h2: "Give every machine type the prestart it needs",
    body: "Start a 14 day free trial and set up custom prestart templates for your excavators, rollers and the rest of your fleet. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
