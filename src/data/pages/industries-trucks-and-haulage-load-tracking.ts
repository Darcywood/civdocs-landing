import type { ContentPageData } from '@/data/pages/types';

export const industriesTrucksAndHaulageLoadTracking: ContentPageData = {
  slug: "load-tracking",
  route: "/industries/trucks-and-haulage/load-tracking",
  title: "Truck Load Counting App by Number Plate | CivDocs",
  description: "Count tipper and truck-and-dog loads by number plate on site. Record tonnes or cubic metres, attach time-stamped docket photos and export PDF or CSV at knock-off.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Trucks & Haulage", href: "/industries/trucks-and-haulage" },
    { name: "Load Tracking" },
  ],
  h1: "Truck load counting app by number plate",
  topAnswer: "CivDocs Truck Tracking lets your truck captain or drivers add each truck by number plate, pick the material being carted and tap Add load every trip. Every load records tonnes or cubic metres with a timestamp and optional docket photo, feeds straight into job charges or project quantities, and exports as a PDF or CSV grouped by number plate at the end of the day.",
  audience: "For tipper operators, truck captains, haulage crews and site supervisors who are done counting loads in a paper book.",
  proof: {
    text: "Every load is time stamped under the truck's number plate, editable if someone taps twice by mistake, and ready to export as a PDF or CSV at knock-off.",
  },
  screenshot: {
    src: "/images/pages/wave2-quarry-trucks.webp",
    alt: "CivDocs trucks register showing truck number plates and capacities for load tracking",
    caption: "Set up custom truck capacities in cubic metres so every load calculates automatically.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "problem-with-load-books",
      h2: "Why paper load books cost you loads every week",
      body: "Counting loads in a notebook falls apart the second a site gets busy. Loads get missed when two trucks tip back to back, the book stays in the back of the truck, numbers get forgotten and the office ends up guessing totals because nothing was recorded digitally.\n\nTruck Tracking sits under **Site Works** on the CivDocs sidebar alongside Site Diary and Site Equipment, and works on both plant hire jobs and civil projects.",
    },
    {
      id: "how-load-counting-works",
      h2: "How load counting works on site",
      body: "1. **Add each truck by number plate:** Either the truck captain running the trucks for the day or the truck drivers themselves can add number plates.\n2. **Pick the materials:** Add the materials being carted for the day. Materials can be changed at any time if the crew switches from rock to fill.\n3. **Tap Add load:** Every load records tonnes or cubic metres and stamps the exact time.\n4. **Attach the docket photo (optional):** Snap a time-stamped photo of the quarry or tip docket straight against that load.\n5. **Fix mistakes on the spot:** Anything can be edited or corrected if someone taps a load by mistake.",
      screenshot: {
        src: "/images/device/m-truck-loads-export.webp",
        alt: "CivDocs end of day loads export on a phone with timestamps and total tonnes",
        caption: "CivDocs end of day loads export on a phone with timestamps and total tonnes",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "custom-trucks-and-capacities",
      h2: "Custom trucks, cubic metre capacities and material conversions",
      body: "Admins and supervisors can set up custom trucks, such as a truck and dog trailer or an articulated dump truck that carries a fixed volume.\n\n| Setting | How it works in CivDocs |\n|---|---|\n| Truck capacity | Set in cubic metres under Settings > Loads, Settings > Materials and Charges (plant hire view mode), Plant > Machines > Trucks or as custom quarry trucks |\n| Material conversion | On each site, pick the conversion between cubic metres and tonnes for each material type |\n| Linked materials | Link a custom truck to a material on the job so CivDocs knows exactly how much that truck carts every load |\n| End-of-day export | Click Export data for a PDF or CSV with each truck's number plate as a header, all time-stamped loads underneath and total tonnes |",
    },
    {
      id: "where-loads-land",
      h2: "Where the loads and charges land",
      body: "- **Plant hire jobs (such as cut and fill charged per metre):** Every load is calculated from the truck's capacity and the job's rate, added to the job under materials and charges, and pulled into the [master day docket](/features/logbook/master-day-dockets) ready to invoice at the end of the month.\n- **Civil projects:** Each load lands on the project scope as a cost, especially with the docket attached, and deducts automatically from the quantity still to come in. For example, if 1,000 tonne of rock is ordered and a 30 tonne load arrives, CivDocs updates the remaining balance to 970 tonne with no manual tallying.\n\nFor the full feature breakdown, see [CivDocs Truck Tracking](/features/truck-tracking).",
    },
  ],
  faqs: [
    {
      question: "Can we switch materials halfway through the day?",
      answer: "Yes. You can add and change the materials being carted at any time during the day without starting a new sheet.",
    },
    {
      question: "What happens if a driver or truck captain taps Add load twice by mistake?",
      answer: "Anything can be edited or fixed in Truck Tracking, so an accidental load can be corrected right away.",
    },
    {
      question: "What does the end-of-day export look like?",
      answer: "Click Export data to download or share a PDF or CSV. Each truck's number plate appears as a header with all its time-stamped loads and total tonnes listed underneath.",
    },
    {
      question: "Does Truck Tracking work for both tonnes and cubic metres?",
      answer: "Yes. Loads can be recorded in tonnes or cubic metres, and custom trucks have their cubic metre capacity converted to tonnes using the conversion you set for each material on that site.",
    },
  ],
  cta: {
    h2: "Ditch the paper load book on your next cartage job",
    body: "Start a free trial or book a quick walkthrough to see Truck Tracking counting loads by number plate on your phone.",
  },
  relatedLinks: [
    {
      href: "/industries/trucks-and-haulage",
      title: "Trucks and haulage hub",
      text: "Overview of CivDocs for tipper, haulage and plant fleets.",
    },
    {
      href: "/features/truck-tracking",
      title: "Truck Tracking feature",
      text: "Full breakdown of Site Works > Truck Tracking.",
    },
    {
      href: "/features/truck-tracking/loads-to-project-quantities",
      title: "Loads to project quantities",
      text: "How loads automatically deduct from remaining ordered tonnes.",
    },
    {
      href: "/industries/trucks-and-haulage/truck-earnings",
      title: "Truck earnings",
      text: "Track what each truck earns and costs across the month.",
    },
  ],
  dateModified: '2026-12-26',
};
