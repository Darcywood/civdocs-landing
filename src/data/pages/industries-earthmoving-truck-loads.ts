import type { ContentPageData } from '@/data/pages/types';

export const industriesEarthmovingTruckLoads: ContentPageData = {
  slug: "truck-loads",
  route: "/industries/earthmoving/truck-loads",
  title: "Truck Load Tracking App for Earthmoving: Load Counts by Number Plate | CivDocs",
  description: "CivDocs truck tracking for earthmoving and excavation crews. Add trucks by number plate, tap Add load for every load with tonnes or cubic metres, attach docket photos, and export the day as a PDF or CSV.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Earthmoving", href: "/industries/earthmoving" },
    { name: "Truck loads" },
  ],
  h1: "Truck load tracking app for earthmoving and excavation",
  topAnswer: "CivDocs truck tracking is a truck load tracking app for earthmoving and excavation crews. The truck captain or drivers add each truck by number plate and tap Add load for every load, which records tonnes or cubic metres with a time stamp. Loads land on the job or project scope, and the day exports as a PDF or CSV.",
  audience: "For earthmoving and excavation contractors who count truck loads on cut and fill, cartage and bulk earthworks.",
  proof: {
    text: "\"I can actually see how many loads my trucks are doing, and invoicing off it is straightforward now.\"",
    attribution: "Nikola, Jovex Group",
  },
  screenshot: {
    src: "/images/pages/wave2-site-diary.webp",
    alt: "CivDocs Site Diary for Palm Beach Carpark Test Job on Thursday 24 December, with notes, Materials in, Subbie, Add load and Add docket, and plant and labour empty for the day",
    caption: "Site Diary for a selected project, with notes, load and docket buttons, and plant and labour for the day.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "counting-loads-in-a-book",
      h2: "Counting loads in a book",
      body: "Before truck tracking, crews counted loads by hand in a book. Loads got missed, the book got left in the back of the truck, the numbers got forgotten, and the calculations were wrong because none of it was digital.\n\nWith CivDocs every load is tapped in on the phone as it happens, against the truck's number plate, so the count is there at the end of the day without anyone adding it up.",
    },
    {
      id: "how-load-counting-works-on-site",
      h2: "How load counting works on site",
      body: "A day of load counting follows the same order.\n\n1. **Add the trucks.** Add a truck by its number plate. Either the truck captain running the trucks for the day, or the truck drivers themselves, can add plates.\n2. **Add the materials.** Add the materials being carted for the day. Materials can be changed at any time.\n3. **Tap every load.** Every load, tap Add load on the number plate. Each load records tonnes or cubic metres and is time stamped.\n4. **Attach the docket.** Optionally attach the docket as a time-stamped photo.\n5. **Fix mistakes.** Anything can be edited or fixed, for example if someone taps a load by mistake.\n6. **Export the day.** At the end of the day, click Export data and export as a PDF or CSV.\n\nTruck tracking sits under Site Works on the sidebar, alongside Site Diary and Site Equipment. More on the module itself is on the [truck tracking](/features/truck-tracking) page.",
    },
    {
      id: "custom-trucks-and-capacities",
      h2: "Custom trucks and capacities",
      body: "Admins and supervisors set up custom trucks, for example a truck and trailer or a Moxie that carries a set amount. Truck capacity is set in cubic metres, and on each site you pick the conversion between cubic metres and tonnes for each material type.\n\nA custom truck can be linked to a material on the job, so CivDocs knows exactly how much that truck carts on every load. Custom trucks are set up in Settings > Loads, Settings > Materials and Charges (plant hire view), Plant > Machines > Trucks, or as custom quarry trucks.",
    },
    {
      id: "where-the-loads-and-the-money-land",
      h2: "Where the loads and the money land",
      body: "Truck tracking works on both civil projects and plant hire jobs.\n\n| Work type | What happens to each load |\n|---|---|\n| Plant hire jobs, for example cut and fill charged per metre | Every load is calculated automatically from the truck's capacity and the job's rate, and put onto the job as a charge under materials and charges. It's pulled into the master day docket and is ready to invoice at the end of the month. |\n| Civil projects | Each load lands on the project scope as a cost, especially when the docket is attached. It comes off the quantity still to come in automatically. |\n\nFor example, on a plant hire job charged per metre for cut and fill, every load a Moxie does is calculated and charged to the job automatically, with nobody adding it up. On a civil project, if 1,000 tonne of rock is ordered and a 30 tonne load comes in, 970 tonne is left, with no supervisor doing it by hand.\n\nPlant hire loads on a master docket are covered on [master day dockets](/features/logbook/master-day-dockets), and project costs on [civil contractor job cost tracking](/civil-contractors/job-cost-tracking).",
    },
    {
      id: "end-of-day-export",
      h2: "End of day export",
      body: "The export lists each truck's number plate as a header, with all its loads and the total tonnes underneath. Everything is time stamped. Download it or share it straight from the PDF viewer, ready to send to management.",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment.webp",
        alt: "CivDocs Plant screen with Machines, Combos, Trucks, Light Vehicles, Attachments, Float Fees and Site Equipment tabs",
        caption: "Plant and equipment, including the Trucks tab for saved trucks.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "knowing-how-productive-each-truck-is",
      h2: "Knowing how productive each truck is",
      body: "Truck tracking saves time and money, with no missed loads and no wrong numbers. You know exactly how productive each truck is, so you can use your trucks better. Drivers know they're being tracked, so they lift, and it turns into a bit of a competition between the truck drivers.\n\nBecause every docket is photographed on site, at the end of the month you can put the quarry's invoice into Bills, and CivDocs matches the quarry invoice against the dockets that came in on site, so you're not getting overcharged.\n\nLoads also show up alongside the rest of the day in the [earthworks site diary](/industries/earthmoving/site-diary). For the bigger picture, see [earthmoving software for earthmoving and excavation contractors](/industries/earthmoving).",
    },
  ],
  faqs: [
    {
      question: "How do you count truck loads with CivDocs?",
      answer: "Add each truck by its number plate, add the materials being carted, then tap Add load on the number plate for every load. Each load records tonnes or cubic metres and is time stamped, and the docket can be attached as a photo.",
    },
    {
      question: "Who adds the loads, the truck captain or the drivers?",
      answer: "Either. The truck captain running the trucks for the day, or the truck drivers themselves, can add plates and loads.",
    },
    {
      question: "Can loads be charged per metre on cut and fill?",
      answer: "Yes. On plant hire jobs, every load is calculated automatically from the truck's capacity and the job's rate, and put onto the job as a charge under materials and charges. It's pulled into the master day docket and is ready to invoice at the end of the month.",
    },
    {
      question: "How do loads affect quantities on a civil project?",
      answer: "Each load comes off the quantity still to come in automatically. For example, 1,000 tonne of rock ordered, a 30 tonne load comes in, and 970 tonne is left.",
    },
    {
      question: "What happens if someone taps a load by mistake?",
      answer: "Anything can be edited or fixed, so a load tapped by mistake can be corrected.",
    },
    {
      question: "Can I export the day's loads?",
      answer: "Yes. At the end of the day, click Export data and export as a PDF or CSV. Each truck's number plate is a header, with all its loads and the total tonnes underneath, all time stamped.",
    },
  ],
  cta: {
    h2: "Swap the load book for a truck load tracking app",
    body: "Start a 14 day free trial and count your next day's loads by number plate. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
  relatedLinks: [
    {
      href: '/free-tools/calculators/truck-loads',
      title: 'Truck loads calculator',
      text: 'Work out how many truck loads a volume of material needs, by volume and by payload.',
    },
  ],
};
