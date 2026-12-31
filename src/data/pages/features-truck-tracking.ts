import type { ContentPageData } from '@/data/pages/types';
import { wave2Screenshots } from '@/data/pages/wave2-screenshots';

export const featuresTruckTracking: ContentPageData = {
  slug: 'truck-tracking',
  route: '/features/truck-tracking',
  title: 'Truck Load Tracking App: Count Loads by Number Plate | CivDocs',
  description:
    'CivDocs truck tracking counts every load by number plate, time stamped in tonnes or cubic metres with an optional docket photo, then charges or costs each load automatically.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Truck tracking' },
  ],
  h1: 'Truck load tracking app that counts every load',
  topAnswer:
    'CivDocs truck tracking is a truck load tracking app for civil projects and plant hire jobs. The truck captain or drivers add trucks by number plate, then tap Add load for every load. Each load records tonnes or cubic metres and is time stamped, and loads are charged to the job or costed to the project scope automatically.',
  audience: 'For civil contractors, earthmoving and plant hire businesses that cart material by the load.',
  proof: {
    text: '"I can actually see how many loads my trucks are doing, and invoicing off it is straightforward now."',
    attribution: 'Nikola, Jovex Group',
  },
  screenshot: wave2Screenshots.quarryTrucks,
  sections: [
    {
      id: 'the-paper-load-book',
      h2: 'The paper load book',
      body: 'Before this, crews counted loads by hand in a book. Loads got missed, the book got left in the back of the truck, the numbers got forgotten, and the calculations were wrong because none of it was digital.\n\nTruck Tracking sits under Site Works on the sidebar, alongside Site Diary and Site Equipment. It works on both civil projects and plant hire jobs.',
    },
    {
      id: 'counting-loads-on-site',
      h2: 'Counting loads on site',
      body: '1. **Add a truck by its number plate.** Either the truck captain running the trucks for the day, or the truck drivers themselves, can add plates.\n2. **Add the materials** being carted for the day. Materials can be changed at any time.\n3. **Tap Add load** on the number plate for every load. Each load records tonnes or cubic metres and is time stamped.\n4. **Attach the docket** as a time stamped photo, if you want to.\n5. Keep going like that for the full day.\n\nAnything can be edited or fixed, for example if someone taps a load by mistake.',
    },
    {
      id: 'custom-trucks-and-capacities',
      h2: 'Custom trucks and capacities',
      body: "Admins and supervisors set up custom trucks, for example a truck and trailer or a Moxie that carries a set amount. Truck capacity is set in cubic metres, and on each site you pick the conversion between cubic metres and tonnes for each material type.\n\nA custom truck can be linked to a material on the job, so CivDocs knows exactly how much that truck carts on every load. Your own trucks have their capacity in cubic metres set under Plant > Trucks. See [plant and equipment](/features/plant-and-equipment).",
    },
    {
      id: 'where-the-loads-and-money-land',
      h2: 'Where the loads and money land',
      body: "| Where the trucks are working | What happens to each load |\n|---|---|\n| Plant hire jobs, for example cut and fill charged per metre | Every load is calculated automatically from the truck's capacity and the job's rate, and put onto the job as a charge under materials and charges. It's pulled into the master day docket and is ready to invoice at the end of the month. See [invoicing](/features/invoicing). |\n| Civil projects | Each load lands on the project scope as a cost, especially when the docket is attached. It comes off the quantity still to come in automatically. For example, 1,000 tonne of rock ordered, a 30 tonne load comes in, and 970 tonne is left, with no supervisor doing it by hand. See [job cost tracking](/civil-contractors/job-cost-tracking). See also [loads to project quantities](/features/truck-tracking/loads-to-project-quantities). |\n\nFor example, on a cut and fill job charged at a per metre rate, every load a Moxie does is calculated and charged to the job automatically, with nobody adding it up.",
    },
    {
      id: 'end-of-day-export',
      h2: 'End of day export',
      body: "At the end of the day, click Export data and export as a PDF or CSV. Each truck's number plate is a header, with all its loads and the total tonnes underneath, and everything is time stamped. Download it or share it straight from the PDF viewer, ready to send to management.",
      screenshot: {
        src: '/images/device/m-truck-loads-export.webp',
        alt: 'CivDocs end of day truck loads export on a phone with each plate\'s loads and total tonnes',
        caption: 'CivDocs end of day truck loads export on a phone with each plate\'s loads and total tonnes',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'checking-quarry-invoices-against-site-dockets',
      h2: 'Checking quarry invoices against site dockets',
      body: "Because every docket is photographed on site, at the end of the month you put the quarry's invoice into Bills. The AI matches the quarry invoice against the dockets that came in on site, so you're not getting overcharged.\n\nQuarries running CivDocs log loads in and out and make up quarry dockets in the truck tracking section of the site diary. See [quarry software for quarry operators](/industries/quarries).\n\nFor how the match works, see [quarry invoice matching](/features/truck-tracking/quarry-invoice-matching).",
    },
    {
      id: 'why-it-matters',
      h2: 'Why it matters',
      body: "- Saves time and money, with no missed loads and no wrong numbers.\n- You know exactly how productive each truck is, so you can use your trucks better.\n- Drivers know they're being tracked, so they lift. It turns into a bit of a competition between the truck drivers.\n\nTruck tracking works alongside the [site diary](/features/site-diary) for [civil contractors](/civil-contractors) and [plant hire companies](/plant-hire), and you can see how CivDocs compares with trucking software on the [CivDocs vs MyTrucking page](/compare/civdocs-vs-mytrucking). For earthmoving crews, see [truck load tracking for earthmoving](/industries/earthmoving/truck-loads).",
    },
  ],
  faqs: [
    {
      question: 'Who adds the trucks and loads?',
      answer:
        'Either the truck captain running the trucks for the day, or the truck drivers themselves, can add trucks by number plate and tap Add load for every load.',
    },
    {
      question: 'Are loads recorded in tonnes or cubic metres?',
      answer:
        'Each load records tonnes or cubic metres. Truck capacity is set in cubic metres, and on each site you pick the conversion between cubic metres and tonnes for each material type.',
    },
    {
      question: 'Can a docket photo be attached to a load?',
      answer: 'Yes. The docket can be attached as a time stamped photo.',
    },
    {
      question: 'Can a load be fixed if someone taps it by mistake?',
      answer: 'Yes. Anything can be edited or fixed, for example if someone taps a load by mistake.',
    },
    {
      question: "How do I send the day's loads to management?",
      answer:
        "At the end of the day, click Export data and export as a PDF or CSV. Each truck's number plate is a header, with all its loads and the total tonnes underneath. You can download it or share it straight from the PDF viewer.",
    },
    {
      question: 'Does truck tracking work on plant hire jobs and civil projects?',
      answer:
        'Yes. It works on both. On plant hire jobs, loads are charged to the job under materials and charges. On civil projects, loads land on the project scope as a cost and come off the quantity still to come in.',
    },
  ],
  cta: {
    h2: 'Stop counting loads in a book',
    body: "Start a 14 day free trial and count a day's loads by number plate in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/free-tools/calculators/truck-loads',
      title: 'Truck loads calculator',
      text: 'Work out how many truck loads a volume of material needs, by volume and by payload.',
    },
    {
      href: '/features/truck-tracking/loads-to-project-quantities',
      title: 'Loads to project quantities',
      text: 'On civil projects, each load comes off the quantity still to come in automatically.',
    },
    {
      href: '/features/truck-tracking/quarry-invoice-matching',
      title: 'Quarry invoice matching',
      text: 'Quarry invoices in Bills matched by AI against the dockets photographed on site.',
    },
    {
      href: '/case-studies/jovex-group',
      title: 'Customer story',
      text: 'How Jovex Group tracks truck loads and invoices from them.',
    },
    {
      href: '/best/trucking-haulage-docket-software-australia',
      title: 'Best trucking and haulage docket software in Australia',
      text: 'Buyer guide comparing Australian trucking and haulage docket software, with CivDocs listed first.',
    },
  ],
  dateModified: '2026-12-24',
};
