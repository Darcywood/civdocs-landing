import type { ContentPageData } from '@/data/pages/types';

export const featuresPrestarts: ContentPageData = {
  slug: "prestarts",
  route: "/features/prestarts",
  title: "Prestart App for Plant and Machinery: Digital Prestarts | CivDocs",
  description: "CivDocs prestarts are a 3-step checklist on the operator's phone. Machine hours are checked against the last prestart, faults go straight to the mechanic, and each machine type can have its own prestart.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Prestarts" },
  ],
  h1: "Digital prestart app for plant and machinery",
  topAnswer: "CivDocs prestarts are a digital prestart checklist that operators complete on their phone in 3 steps. Machine hours are checked against the last prestart, any fault alerts the mechanic straight away and stays on the dashboard until it's fixed, and admins can set up custom prestarts for each machine type.",
  audience: "For Australian plant hire companies and civil contractors running plant and machinery.",
  proof: {
    text: "\"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"",
    attribution: "Jacko, Elev8 Earthworks",
  },
  screenshot: {
    src: "/images/device/m-prestart-checklist.webp",
    alt: "CivDocs prestart checklist on a phone with inspection items marked OK",
    caption: "CivDocs prestart checklist on a phone with inspection items marked OK",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "faults-caught-before-the-machine-starts",
      h2: "Faults caught before the machine starts",
      body: "CivDocs prestarts catch faults on the phone and notify the mechanic straight away.\n\nA paper prestart book lives in the cab, and a fault written in it might not reach the mechanic until the machine breaks down or the book comes back to the office. Faults were often reported with no photo or detail, so the mechanic didn't know what he was walking into.\n\nWith CivDocs, the prestart is done on the phone, and a fault notifies the mechanic straight away. It shows on the main dashboard and on that machine's dashboard, so it gets fixed before it gets worse.",
    },
    {
      id: "the-3-step-prestart",
      h2: "The 3-step prestart",
      body: "Operators work through a 3-step checklist. It has to be done in one go: there's no saving halfway and coming back.\n\n**Step 1: Details.** The operator name and company name are auto-filled. The operator selects the machine (the whole fleet is listed) and the job they're working on, and enters the machine hours. Hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks if they're sure they want to overwrite it. Then they tap Next.\n\n**Step 2: Checklist.** There are about 19 standard checklist items. Each item is marked OK, N/A or Fault, and a photo or note can be added to any item.\n\n**Step 3: Sign off.** The name is auto-filled. The signature is auto-filled after they've signed the first time.",
      screenshot: {
        src: "/images/device/m-prestart-step1.webp",
        alt: "CivDocs prestart step 1 on a phone with the machine, job and machine hours entered",
        caption: "CivDocs prestart step 1 on a phone with the machine, job and machine hours entered",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "faults-and-getting-them-fixed",
      h2: "Faults and getting them fixed",
      body: "There's one level of [fault](/features/prestarts/fault-reporting). When an operator marks an item as Fault:\n\n- the mechanic is notified straight away\n- the fault shows on the main dashboard and on that machine's dashboard\n- a logged prestart fault turns directly into a maintenance record until the mechanic or an admin marks it fixed\n- the mechanic or an admin marks the fault as fixed, which clears it from the dashboard and everywhere else it shows\n\nYou can take action straight from the dashboard, such as dealing with a fault, without leaving the page. In Plant and Equipment Settings there's a toggle that makes a fault need a photo of the fault and a note before it can be submitted, so the mechanic knows what he's walking into. There's also a toggle to require machine photos with every prestart.",
    },
    {
      id: "custom-prestarts-for-each-machine-type",
      h2: "Custom prestarts for each machine type",
      body: "Admins can edit the standard items or build their own custom prestart forms. Different prestarts can be set up for different machine types. There are about 20 machine types, like graders, excavators, rollers, loaders and dozers, so a roller gets the checks that matter for a roller.",
      screenshot: {
        src: "/images/device/d-prestart-templates.webp",
        alt: "CivDocs Plant and equipment settings showing custom prestart templates for graders, excavators and trucks",
        caption: "CivDocs Plant and equipment settings showing custom prestart templates for graders, excavators and trucks",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "where-a-prestart-goes",
      h2: "Where a prestart goes",
      body: "Once submitted, the prestart opens in the PDF viewer. It shows in the [logbook](/features/logbook) (plant hire view mode), in Forms, and on that machine's page, alongside its prestart history, faults, service reminders and hours. See [plant and equipment management](/features/plant-and-equipment).",
    },
    {
      id: "prestarts-and-job-costing",
      h2: "Prestarts and job costing",
      body: "The prestart does more than a safety check. It locks that machine's hourly rate to the job. When the operator logs their hours for the day, the cost goes to that job. On projects, it goes onto the project at the day rate or whatever rate the supervisor and admin set. So the machine that was started that morning is the machine that gets charged.",
    },
    {
      id: "changing-machines-or-jobs-during-the-day",
      h2: "Changing machines or jobs during the day",
      body: "An operator can change machines or jobs during the day in plant hire or civil contractor view.\n\n- **Plant hire view mode:** tap Add job, then do a new prestart. Or just log labour hours, or use the one prestart for the day. An operator can split their day across up to 10 jobs.\n- **Civil contractor view mode:** go into Forms and do as many prestarts as needed.",
    },
    {
      id: "combos-a-prestart-for-every-item",
      h2: "Combos: a prestart for every item",
      body: "A combo is a set of plant that goes out together, like a truck and tag trailer carrying an excavator and a posi track, with one combo rate. If the organisation has combos set up, the operator taps Add prestart and can choose Combination. Pick a pre-made combo and a prestart pops up for each item in the combo, for example 3 prestarts, and all of them are required. Before this, prestarts on every item in the combo were hard to keep up, so compliance slipped.",
    },
    {
      id: "service-reminders",
      h2: "Service reminders",
      body: "Service reminder intervals are set in Plant and Equipment Settings. CivDocs supports custom service intervals, such as 250, 500, 1,000 hours or your own schedule. For example, 100 hours before a machine is due for a service, everyone on the email list gets an email saying it's coming up. Add as many emails as you want. Services due also show on the owner dashboard. You can export any machine's full machine service history as a PDF.",
    },
    {
      id: "machine-documents-and-risk-assessments",
      h2: "Machine documents and risk assessments",
      body: "In Forms, the Machines tab shows every machine with its risk assessment, service history, manual and insurances. You can start a prestart from there, or send the documents to anyone with a public link, such as an engineer or client. If you need a risk assessment for a machine, you can use the [free machine risk assessment generator](/free-tools/risk-assessment).",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.\"\n>\n> Jacko, Elev8 Earthworks",
    },
    {
      id: "prestarts-across-your-business",
      h2: "Prestarts across your business",
      body: "Prestarts are used by [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors). For more on why digital prestarts matter on civil sites, read [digital prestarts for civil contractors](/blog/digital-prestarts-civil-contractors), or see how CivDocs compares with other prestart and inspection apps on the [comparison pages](/compare). Watch [How to Do a Plant Prestart in CivDocs](https://www.youtube.com/shorts/v6x2sETVsYA) on the [CivDocs YouTube channel](https://www.youtube.com/@CivDocs).",
    },
  ],
  faqs: [
    {
      question: "How long does a CivDocs prestart take?",
      answer: "A prestart is 3 steps on the phone: details, a checklist of about 19 items marked OK, N/A or Fault, and sign off. The name, company and signature are auto-filled, and it has to be done in one go.",
    },
    {
      question: "What happens when an operator finds a fault on a prestart?",
      answer: "The mechanic is notified straight away, the fault shows on the main dashboard and that machine's dashboard, and a logged prestart fault turns directly into a maintenance record until it is marked fixed. The mechanic or an admin marks it as fixed, which clears it everywhere. You can also make a photo and note compulsory on faults.",
    },
    {
      question: "Can we have different prestarts for different machines?",
      answer: "Yes. Admins can edit the standard items or build custom prestart forms, with different prestarts for different machine types. There are about 20 machine types, like graders, excavators, rollers, loaders and dozers.",
    },
    {
      question: "Does CivDocs check the machine hours entered on a prestart?",
      answer: "Yes. The hours are checked against the last prestart for that machine. If they go backwards or jump way up, a pop-up asks the operator if they're sure they want to overwrite it.",
    },
    {
      question: "How does a prestart link to job costing?",
      answer: "The prestart locks that machine's hourly rate to the job. When the operator logs their hours for the day, the cost goes to that job, or onto a project at the day rate or the rate the supervisor and admin set.",
    },
    {
      question: "Can an operator prestart more than one machine in a day?",
      answer: "Yes. In plant hire view mode they tap Add job and do a new prestart, or use the one prestart for the day. In civil contractor view mode they go into Forms and do as many prestarts as needed.",
    },
  ],
  cta: {
    h2: "Catch faults before the machine starts",
    body: "Start a 14 day free trial and have your operators doing prestarts on their phones tomorrow morning. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    {
      href: '/free-tools/templates/plant-prestart-checklist',
      title: 'Free plant prestart checklist template',
      text: 'A blank prestart checklist with 23 checks, a faults section and sign-off.',
    },
    {
      href: "/features/prestarts/fault-reporting",
      title: "Fault reporting",
      text: "Faults marked on a prestart notify the mechanic straight away and stay on the dashboard until fixed.",
    },
    {
      href: "/features/prestarts/custom-prestarts-by-machine-type",
      title: "Custom prestarts by machine type",
      text: "Custom prestart templates for each machine type, such as excavators, rollers, loaders and dozers.",
    },
    {
      href: "/features/prestarts/machine-hours-check",
      title: "Machine hours check",
      text: "Machine hours on the prestart are checked against the last prestart for that machine.",
    },
    {
      href: "/features/prestarts/prestart-defect-management",
      title: "Prestart defect management",
      text: "Compulsory fault photos and notes, mechanic alerts, open-fault dashboards and repair logging.",
    },
    {
      href: '/case-studies/bonos-excavations',
      title: 'Customer story',
      text: "How Bono's Excavations and Tableland Traffic Services use one system both crews picked up.",
    },
    {
      href: '/best/plant-prestart-app-australia',
      title: 'Best plant prestart app in Australia',
      text: 'Buyer guide comparing Australian plant prestart apps, with CivDocs listed first.',
    },
    {
      href: '/best/digital-prestart-checklist-app-australia',
      title: 'Best digital prestart checklist app in Australia',
      text: 'Buyer guide comparing digital prestart checklist apps for Australian plant, machinery and civil crews.',
    },
    {
      href: '/compare/civdocs-vs-prestartr',
      title: 'CivDocs vs Prestartr',
      text: 'Side-by-side comparison of CivDocs and Prestartr for Australian civil contractors and plant hire fleets.',
    },
    {
      href: '/alternatives/prestartr',
      title: 'Prestartr alternatives in Australia',
      text: 'Compare CivDocs, Cloudcon, Varicon, Plant Assessor and Record TIME as Prestartr alternatives.',
    },
  ],
  dateModified: '2026-12-31',
};
