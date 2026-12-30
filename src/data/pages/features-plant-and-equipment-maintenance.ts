import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentMaintenance: ContentPageData = {
  slug: "maintenance",
  route: "/features/plant-and-equipment/maintenance",
  title: "Plant Maintenance Records: Breakdown Repairs and Expendables | CivDocs",
  description: "Log breakdown repairs and expendables for each machine in CivDocs, with parts, labour and other costs, invoice numbers and receipts. Repair and expendable costs go into the machine's earnings and upkeep.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Maintenance" },
  ],
  h1: "Plant maintenance records for breakdown repairs and expendables",
  topAnswer: "CivDocs maintenance is where breakdown repairs go: unscheduled corrective work such as failed components, tyres and electrical faults. Each repair record holds the description, date, machine hours, service provider, service person, invoice number, parts, labour and other costs, and the invoice or receipt. The Expendables tab records fuel, cutting edges, ripper tines, cleaning products and other running costs. Repair and expendable costs go into the machine's earnings and upkeep.",
  audience: "For Australian plant hire companies and civil contractors who want every breakdown repair and running cost recorded against the machine.",
  proof: {
    text: "Scheduled services stay in service history. Maintenance is for the unscheduled work, logged with parts and labour.",
  },
  screenshot: {
    src: "/images/pages/maintenance-breakdown-repairs.webp",
    alt: "CivDocs Maintenance screen for a machine with Maintenance and Expendables tabs and an Add record button, beside the Add maintenance record form with description, date, machine hours, service provider, service person, invoice number, parts, labour and other costs, and an invoice or receipt attachment",
    caption: "Breakdown repairs for a machine, and the Add maintenance record form.",
    width: 1440,
    height: 900,
  },
  sections: [
    {
      id: "maintenance-is-separate-from-service-history",
      h2: "Maintenance is separate from service history",
      body: "Planned services and breakdowns are different jobs, so CivDocs keeps them in different places. [Service history](/features/plant-and-equipment/service-history) is the timeline of planned services, such as the 250 hr and 500 hr service. Maintenance is for unscheduled corrective work: failed components, tyres, electrical faults and so on.\n\nOpen a machine and go to Maintenance. There are two tabs:\n\n| Tab | What goes there |\n|---|---|\n| Maintenance | Breakdown repairs, with parts, labour and other costs and the invoice or receipt |\n| Expendables | Fuel, wear parts, consumables and other operating expenses |",
    },
    {
      id: "what-goes-on-a-breakdown-repair",
      h2: "What goes on a breakdown repair",
      body: "Click Add record to open Add maintenance record. The machine hours are filled in from the machine's current hours, and you can change them.\n\n| Field | What it's for |\n|---|---|\n| Description | What was done, for example injectors replaced |\n| Date | The date of the repair |\n| Machine hours | The machine hours at the time of the repair |\n| Service provider | Who did the work, for example Hartwigs |\n| Service person | The person who did the work (optional) |\n| Invoice number | The invoice for the repair |\n| Parts cost, labour cost, other | All optional. Use Other when an invoice total has no parts and labour split |\n| Invoice / receipt | Attach the invoice or receipt (optional) |",
    },
    {
      id: "expendables-fuel-wear-parts-and-consumables",
      h2: "Expendables: fuel, wear parts and consumables",
      body: "The Expendables tab is for fuel, wear parts, consumables and other operating expenses. Click to add an expense and pick a category:\n\n- Fuel\n- Cutting edges\n- Ripper tines\n- Cleaning products\n- Other\n\nThen enter the date and cost, the litres if it's fuel (optional), a description (optional) and a receipt photo (optional).",
      screenshot: {
        src: "/images/pages/maintenance-expendables-add-expense.webp",
        alt: "CivDocs Add expense form on the Expendables tab, with categories Fuel, Cutting edges, Ripper tines, Cleaning products and Other, plus date, cost, litres, description and receipt photo",
        caption: "Adding an expendable expense, with its category, cost and receipt.",
        width: 1440,
        height: 900,
      },
    },
    {
      id: "repair-and-expendable-costs-in-earnings-and-upkeep",
      h2: "Repair and expendable costs go into earnings and upkeep",
      body: "Service, repair and expendable costs all go into the machine's Earnings and upkeep. Pick a time frame and you can see what the machine earned against what it cost to keep running, including breakdowns and expendables. See [machine profitability](/features/plant-and-equipment/machine-profitability).\n\nFuel entered as an expendable is used for the machine's fuel cost in Earnings and upkeep, instead of the rough figure from the fuel burn rate.",
    },
    {
      id: "how-to-log-a-breakdown-repair",
      h2: "How to log a breakdown repair",
      body: "1. Open the machine and go to Maintenance.\n2. Click Add record.\n3. Enter the description, date, machine hours, service provider, service person and invoice number.\n4. Enter the parts, labour or other costs, and attach the invoice or receipt if you have it.\n5. Click Add record.",
    },
    {
      id: "faults-from-prestarts",
      h2: "Faults from prestarts",
      body: "A fault marked on a [prestart](/features/prestarts) alerts the mechanic and stays on the dashboard until it's fixed. See [plant fault reporting](/features/prestarts/fault-reporting). Prestart faults aren't linked to maintenance records, so if you want the repair and its cost on record, add a maintenance record for it.",
    },
    {
      id: "trucks-light-vehicles-and-who-can-add-records",
      h2: "Trucks, light vehicles and who can add records",
      body: "Trucks and light vehicles have maintenance as well as machines. See [trucks and trailers](/features/plant-and-equipment/trucks-and-trailers) and [light vehicles](/features/plant-and-equipment/light-vehicles).\n\nAdmins and mechanics can add maintenance records.",
    },
  ],
  faqs: [
    {
      question: "What counts as maintenance in CivDocs?",
      answer: "Maintenance is for breakdown repairs: unscheduled corrective work such as failed components, tyres and electrical faults. Scheduled services stay in service history.",
    },
    {
      question: "What can we record on a maintenance record?",
      answer: "The description, date, machine hours, service provider, service person, invoice number, parts cost, labour cost, other cost, and the invoice or receipt.",
    },
    {
      question: "What if an invoice doesn't split parts and labour?",
      answer: "Use the Other cost field. It's there for when an invoice total has no parts and labour split.",
    },
    {
      question: "What are expendables in CivDocs?",
      answer: "Expendables are fuel, wear parts, consumables and other operating expenses for a machine. The categories are Fuel, Cutting edges, Ripper tines, Cleaning products and Other, and each expense can have a date, cost, litres, description and receipt photo.",
    },
    {
      question: "Do repair and expendable costs count towards machine profitability?",
      answer: "Yes. Service, repair and expendable costs all go into the machine's Earnings and upkeep.",
    },
    {
      question: "Are prestart faults linked to maintenance records?",
      answer: "No. Prestart faults aren't linked to maintenance records. A fault alerts the mechanic and stays on the dashboard until it's fixed, and the repair can be logged as a maintenance record.",
    },
    {
      question: "Who can add maintenance records?",
      answer: "Admins and mechanics.",
    },
    {
      question: "Do trucks and light vehicles have maintenance records?",
      answer: "Yes. Trucks and light vehicles have maintenance as well as machines.",
    },
  ],
  cta: {
    h2: "Know what breakdowns and expendables are costing each machine",
    body: "Start a 14 day free trial and log repairs and expendables against your machines. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/plant-and-equipment/service-history",
      title: "Service history",
      text: "Planned services on a timeline by hours, with service reports created in CivDocs.",
    },
    {
      href: "/features/plant-and-equipment/machine-profitability",
      title: "Machine profitability",
      text: "Earnings and upkeep takes servicing, repairs and expendables off what each machine earned.",
    },
    {
      href: "/features/prestarts/fault-reporting",
      title: "Fault reporting",
      text: "Prestart faults alert the mechanic and stay on the dashboard until fixed.",
    },
    {
      href: "/features/plant-and-equipment",
      title: "Plant and equipment",
      text: "Machines, trucks, attachments, combos and float fees in one place.",
    },
    {
      href: "/case-studies/glade-civil",
      title: "Customer story",
      text: "How Glade Civil tracks machine profitability, servicing and maintenance.",
    },
    {
      href: "/best/fleet-maintenance-software-civil-plant-australia",
      title: "Best fleet maintenance software for civil plant in Australia",
      text: "Buyer guide comparing fleet maintenance software for civil plant, with CivDocs listed first.",
    },
  ],
  dateModified: "2026-12-27",
};
