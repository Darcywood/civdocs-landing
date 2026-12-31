import type { ContentPageData } from '@/data/pages/types';
import { batch3cScreenshots } from '@/data/pages/batch3c-screenshots';

export const featuresTruckTrackingLoadsToProjectQuantities: ContentPageData = {
  slug: "loads-to-project-quantities",
  route: "/features/truck-tracking/loads-to-project-quantities",
  title: "Material Quantity Tracking on Civil Projects from Truck Loads | CivDocs",
  description: "On civil projects, each truck load in CivDocs lands on the project scope as a cost and comes off the quantity still to come in automatically, with no supervisor doing it by hand.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Truck tracking", href: "/features/truck-tracking" },
    { name: "Loads to project quantities" },
  ],
  h1: "Truck loads taken off the quantity still to come in",
  topAnswer: "On civil projects, each load counted in CivDocs truck tracking lands on the project scope as a cost, especially when the docket is attached, and comes off the quantity still to come in automatically. For example, with 1,000 tonne of rock ordered, a 30 tonne load comes in and 970 tonne is left, with no supervisor doing it by hand.",
  audience: "For civil contractors, project managers and supervisors tracking material quantities coming onto a project.",
  proof: {
    text: "\"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.\"",
    attribution: "Riley, RMF Concreting",
  },
  screenshot: batch3cScreenshots.quarryTrucks,
  sections: [
    {
      id: "counting-down-quantities-by-hand",
      h2: "Counting down quantities by hand",
      body: "Before truck tracking, crews counted loads by hand in a book. Loads got missed, the book got left in the back of the truck, the numbers got forgotten, and the calculations were wrong because none of it was digital. Working out how much material was still to come in meant going back through the book.",
    },
    {
      id: "how-a-load-comes-off-the-quantity",
      h2: "How a load comes off the quantity",
      body: "| Step | What happens |\n|---|---|\n| 1. Add the truck | Add a truck by its number plate. The truck captain or the truck drivers themselves can add plates. |\n| 2. Add the materials | Add the materials being carted for the day. Materials can be changed at any time. |\n| 3. Tap Add load | Every load, tap Add load on the number plate. Each load records tonnes or cubic metres and is time stamped. |\n| 4. Attach the docket | Optionally attach the docket as a time-stamped photo. |\n| 5. Quantity updates | On civil projects, the load lands on the project scope as a cost and comes off the quantity still to come in automatically. |\n\nAnything can be edited or fixed, for example if someone taps a load by mistake. See [truck tracking](/features/truck-tracking) for the full load counting steps.",
    },
    {
      id: "worked-example-rock-coming-onto-a-project",
      h2: "Worked example: rock coming onto a project",
      body: "| Event | Quantity still to come in |\n|---|---|\n| Rock ordered for the project scope | 1,000 tonne |\n| A 30 tonne load comes in | 970 tonne |\n| The next loads come in | Each load comes off automatically |\n\nNo supervisor has to do it by hand. Supervisors see progress as quantities still to be done, but no dollar figures. Admins see everything, including progress and all the dollar figures, and employees see no progress and no dollar figures.",
      screenshot: {
        src: "/images/device/d-project-quantities.webp",
        alt: "CivDocs project scope showing loads taken off the quantity still to come in",
        caption: "CivDocs project scope showing loads taken off the quantity still to come in",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "where-the-loads-land-on-civil-projects-and-plant-hire-jobs",
      h2: "Where the loads land on civil projects and plant hire jobs",
      body: "| Where the trucks are working | What happens to each load |\n|---|---|\n| Civil projects | Each load lands on the project scope as a cost, especially when the docket is attached, and comes off the quantity still to come in automatically. |\n| Plant hire jobs, for example cut and fill charged per metre | Every load is calculated automatically from the truck's capacity and the job's rate, and put onto the job as a charge under materials and charges. It's pulled into the master day docket and is ready to invoice at the end of the month. |\n\nFor how loads, dockets and hours add up across a project, see [job cost tracking](/civil-contractors/job-cost-tracking). Docket photos collected in the [site diary](/features/site-diary) are added to the project scope in the same way.",
    },
    {
      id: "checking-quantities-against-quarry-invoices",
      h2: "Checking quantities against quarry invoices",
      body: "Because every docket is photographed on site, at the end of the month you put the quarry's invoice into Bills, and the AI matches the quarry invoice against the dockets that came in on site, so you're not getting overcharged. See [quarry invoice matching](/features/truck-tracking/quarry-invoice-matching).\n\nLoads to project quantities is used by [civil contractors](/civil-contractors) running projects with materials coming in by truck.",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs track material quantities on a civil project?",
      answer: "On civil projects, each load counted in truck tracking lands on the project scope as a cost and comes off the quantity still to come in automatically.",
    },
    {
      question: "Can you give an example of a quantity coming down?",
      answer: "Yes. With 1,000 tonne of rock ordered, a 30 tonne load comes in, and 970 tonne is left, with no supervisor doing it by hand.",
    },
    {
      question: "Does the docket need to be attached to a load?",
      answer: "No, it's optional. Each load can have the docket attached as a time-stamped photo, and on civil projects each load lands on the project scope as a cost, especially when the docket is attached.",
    },
    {
      question: "Can supervisors see the dollar figures?",
      answer: "No. Supervisors see progress as quantities still to be done, but no dollar figures. Admins see everything, including progress and all the dollar figures.",
    },
    {
      question: "What if someone taps a load by mistake?",
      answer: "Anything can be edited or fixed, for example if someone taps a load by mistake.",
    },
    {
      question: "Does this work on plant hire jobs too?",
      answer: "Truck tracking works on both civil projects and plant hire jobs. On plant hire jobs, every load is calculated from the truck's capacity and the job's rate and put onto the job as a charge under materials and charges.",
    },
  ],
  cta: {
    h2: "Know how much material is still to come in",
    body: "Start a 14 day free trial and count a day's loads against a project scope. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/case-studies/fogarty-earthmoving',
      title: 'Customer story',
      text: 'How Fogarty Earthmoving stopped missing attachments and float fees.',
    },
  ],
  dateModified: '2026-12-24',
};
