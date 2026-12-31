import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentTrucksAndTrailers: ContentPageData = {
  slug: "trucks-and-trailers",
  route: "/features/plant-and-equipment/trucks-and-trailers",
  title: "Truck & Trailer Fleet Management for Civil Contractors | CivDocs",
  description: "Manage your own tippers, dog trailers and customer quarry trucks in one Plant > Trucks register with cubic metre capacities, service history, rego tracking and truck earnings.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Trucks & Trailers" },
  ],
  h1: "Truck, trailer and quarry truck fleet management for civil contractors",
  topAnswer: "CivDocs Plant > Trucks gives you one register for your own tippers, dog trailers and customer quarry trucks. Your own trucks store their rates, rego, documents, service history, Earnings and upkeep and cubic metre capacity for automatic load calculations, while visiting quarry trucks are saved separately by rego so they are fast to pick on quarry dockets.",
  audience: "For civil contractors, plant hire fleets and quarry operators managing company trucks, dog trailers and visiting customer quarry trucks.",
  proof: {
    text: "Keep company trucks, trailers and customer quarry trucks organised in one tab, linked straight into Truck Tracking load counts and Earnings and upkeep.",
  },
  screenshot: {
    src: "/images/device/d-trucks-list.webp",
    alt: "CivDocs Plant Trucks register showing tippers, trailers and customer quarry trucks",
    caption: "CivDocs Plant Trucks register showing tippers, trailers and customer quarry trucks",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "three-categories-one-tab",
      h2: "Three truck types handled properly in Plant > Trucks",
      body: "Truck fleets on civil and quarry work don't all behave the same way. CivDocs separates them cleanly inside **Plant > Trucks**:\n\n| Type | What you store | Where it is used |\n|---|---|---|\n| Your own trucks | Details, rates, documents, service and maintenance history, Earnings and upkeep, plus capacity in cubic metres | Prestarts, Scheduling, Day Dockets, [Truck Tracking](/features/truck-tracking) automatic load calculations and [truck profitability](/industries/trucks-and-haulage/truck-earnings) |\n| Trailers | Details, rates, documents and service history for trailers such as dog trailers | Fleet register, compliance documents, servicing and combos |\n| Customer quarry trucks | Saved separately by registration number | Fast selection on [quarry dockets](/features/quarry/quarry-dockets) without cluttering your own fleet's earnings or service list |",
    },
    {
      id: "same-depth-as-machines",
      h2: "Rates, rego, documents and earnings just like Machines",
      body: "For your own trucks and trailers, the Trucks tab works the same way as [Plant > Machines](/features/plant-and-equipment):\n\n- Store rego, serial or VIN details, risk assessments, operator manuals, insurances and service records in one place so rego and services stop slipping.\n- Set charge-out rates per truck (including overtime, night shift and client-specific overrides).\n- Keep planned services in [service history](/features/plant-and-equipment/service-history), which trucks show on a timeline by kilometres, and breakdown repairs and expendables in [maintenance](/features/plant-and-equipment/maintenance).\n- Review **Earnings and upkeep** over any time frame to compare logged truck revenue against servicing, maintenance, finance repayments and fuel burn.\n- Set each company truck's capacity in cubic metres so [Truck Tracking](/features/truck-tracking) calculates every load automatically instead of working loads out by hand from a docket book.",
      screenshot: {
        src: "/images/device/d-truck-earnings.webp",
        alt: "CivDocs Earnings and upkeep for a truck showing revenue, servicing, repayments and net profit",
        caption: "CivDocs Earnings and upkeep for a truck showing revenue, servicing, repayments and net profit",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "how-to-add-trucks",
      h2: "How to add a truck, trailer or customer quarry truck",
      body: "**Add your own truck or trailer:**\n\n1. Go to **Plant > Trucks** and add a truck or trailer.\n2. Enter its details, charge-out rates and compliance documents, the same as a machine.\n3. For your own trucks, set the capacity in cubic metres so Truck Tracking calculates loads automatically.\n\n**Add a customer's quarry truck:**\n\n1. Go to **Plant > Trucks** and add a quarry truck.\n2. Enter the registration number so it is ready to select on quarry dockets while staying separate from your own fleet.\n\nRunning a tipper or haulage business alongside civil plant? See the full [Trucks and Haulage hub](/industries/trucks-and-haulage).",
    },
  ],
  faqs: [
    {
      question: "Can we add dog trailers and other trailers alongside our trucks?",
      answer: "Yes. Plant > Trucks lets you add trailers such as dog trailers with their details, rates, documents and service history.",
    },
    {
      question: "Why are customer quarry trucks kept separate from our own trucks?",
      answer: "Saving customers' quarry trucks separately by rego makes them fast to select on quarry dockets without mixing outside trucks into your own fleet's service reminders or Earnings and upkeep.",
    },
    {
      question: "How does truck capacity connect to Truck Tracking?",
      answer: "When you enter a company truck's capacity in cubic metres under Plant > Trucks, Truck Tracking uses that capacity and the site's material conversion to calculate each load automatically.",
    },
    {
      question: "Can we track what each company truck earns and costs?",
      answer: "Yes. Company trucks include the same Earnings and upkeep view as machines, combining logged revenue with maintenance costs, repayments and fuel burn over any chosen time frame.",
    },
  ],
  cta: {
    h2: "Get your trucks, trailers and quarry regos into one register",
    body: "Start a free trial or book a walkthrough to see Plant > Trucks connected to Truck Tracking, prestarts and invoicing.",
  },
  relatedLinks: [
    {
      href: "/features/plant-and-equipment",
      title: "Plant and equipment hub",
      text: "Manage machines, trucks, combos, attachments, light vehicles and float fees.",
    },
    {
      href: "/industries/trucks-and-haulage",
      title: "Trucks and haulage hub",
      text: "How tipper, truck and dog and haulage fleets run CivDocs.",
    },
    {
      href: "/features/truck-tracking",
      title: "Truck Tracking",
      text: "Count loads by number plate using your custom truck capacities.",
    },
    {
      href: "/features/quarry/quarry-dockets",
      title: "Quarry dockets",
      text: "Pick saved customer quarry trucks by rego on quarry dockets.",
    },
  ],
  dateModified: '2026-12-27',
};
