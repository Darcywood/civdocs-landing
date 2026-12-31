import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipment: ContentPageData = {
  slug: "plant-and-equipment",
  route: "/features/plant-and-equipment",
  title: "Plant and Equipment Management Software for Civil and Plant Hire | CivDocs",
  description: "Manage machines, trucks, attachments, combos and float fees in CivDocs. See what each machine earns and costs, get service reminders, keep planned service history on a timeline, and log breakdown repairs and expendables.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment" },
  ],
  h1: "Plant and equipment management that shows what each machine makes you",
  topAnswer: "CivDocs plant and equipment management keeps your machines, trucks, attachments, combos and float fees in one place. Each machine has its rates, documents, prestart, fault and service history, and an earnings and upkeep view that shows what it has earned or lost you, owned or hired in.",
  audience: "For Australian plant hire companies and civil contractors managing machines, attachments and float fees.",
  proof: {
    text: "Reece at Glade Civil says CivDocs means they can be certain they aren't missing float fees or attachments.",
  },
  screenshot: {
    src: "/images/device/d-plant-machines.webp",
    alt: "CivDocs Plant Machines list showing current hours, next service and last prestart for each machine",
    caption: "CivDocs Plant Machines list showing current hours, next service and last prestart for each machine",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "where-it-lives",
      h2: "Where it lives",
      body: "Plant and equipment lives under Plant in the sidebar, with Machines as the main tab.\n\nGo to Plant in the sidebar. The tabs along the top are Machines, Trucks, Combos, Attachments, Light Vehicles, Site Equipment (DPUs, back plates and so on) and Float Fees. Machines is the main tab, because it's the one everyone worries about.\n\nThe problem it replaces: owners didn't really know if a machine was making money. It was a spreadsheet the accountant did once a year, gut feel, or no idea until the finance payments started hurting.",
    },
    {
      id: "adding-machines",
      h2: "Adding machines",
      body: "Add a machine one at a time, or bulk upload as many as you want from a CSV. A template is provided.\n\n- **Details:** name, machine type, serial number, VIN and so on.\n- **Rates:** up to about 6 rates per machine, for example normal, overtime (time and a half, double time), inclement weather and night shift.\n- **Documents:** risk assessment, operator's manual, service history and insurances.\n- **Hired-in machines:** machines you've hired in from someone else can be added too, with what you're paying for them.",
    },
    {
      id: "each-machine-s-page",
      h2: "Each machine's page",
      body: "Each machine's page shows its prestart history, faults, service reminders and hours, plus service history and maintenance, which are kept separately. [Service history](/features/plant-and-equipment/service-history) is the timeline of planned services, and [maintenance](/features/plant-and-equipment/maintenance) is for breakdown repairs and expendables. When an engineer or client needs the machine's documents, they can be sent to anyone with a public link from the Machines tab in Forms. See [prestarts](/features/prestarts) for how faults and prestart history are captured.",
      screenshot: {
        src: "/images/device/d-machine-profile.webp",
        alt: "CivDocs machine profile for GRD-019 showing the photo, current hours, next service and rates",
        caption: "CivDocs machine profile for GRD-019 showing the photo, current hours, next service and rates",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "service-history-and-maintenance",
      h2: "Service history and maintenance",
      body: "Each machine keeps its planned services and its breakdown repairs separately.\n\n- **[Service history](/features/plant-and-equipment/service-history):** planned service intervals and completed work, on a timeline by hours. Record a service by uploading a service sheet, PDF or photo, or create a field service report in CivDocs if you service your own machines.\n- **[Maintenance](/features/plant-and-equipment/maintenance):** breakdown repairs, such as failed components, tyres and electrical faults, plus expendables like fuel, cutting edges and ripper tines.\n\nService, repair and expendable costs go into the machine's Earnings and upkeep. Service reminders are covered on [plant service reminders](/features/plant-and-equipment/service-reminders).",
    },
    {
      id: "earnings-and-upkeep-real-profit-per-machine",
      h2: "Earnings and upkeep: real profit per machine",
      body: "Open a machine and go to Earnings and upkeep. Pick any time frame and see everything the machine has earned, pulled from what's logged in CivDocs.\n\n- Maintenance and servicing costs are taken off to show what it's cost you.\n- Add repayments if it's financed, or leave them off if you own it outright.\n- Set a fuel burn rate, for example 10 litres an hour over 100 hours shows as 1,000 litres. This gives a rough fuel cost and also drives fuel levies.\n- It works out exactly how much each machine has earned or lost you, owned or hired in.\n\nThe dashboard also shows real profit per machine and across the fleet each month. See the [owner dashboard](/features/dashboard).",
      screenshot: {
        src: "/images/device/m-prestart-checklist.webp",
        alt: "CivDocs prestart checklist on a phone linked to the machine",
        caption: "CivDocs prestart checklist on a phone linked to the machine",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "attachments",
      h2: "Attachments",
      body: "Plant > Attachments holds any attachment, for example a mower attachment for a posi track, GPS, a UTS (robotic total station) or hammers.\n\n- Charge each attachment at a flat daily rate or an hourly rate.\n- See all your attachments in one list, and click in to change the rates.\n- Attachments can be dry hired out to people.\n- Operators add the attachment themselves in the [logbook](/features/logbook) each time they use it, for example 4 hours on the hammer for the day. It rolls straight onto the day docket, the job and invoicing at the attachment's rate.\n- Service history and maintenance records can be kept for each attachment, and maintenance and calibration records for GPS equipment. These are records only, with no due dates or reminders.\n\nAttachments were a big source of lost revenue: hammer hours never getting charged because nobody wrote them down.",
    },
    {
      id: "combos",
      h2: "Combos",
      body: "A combo is a set of plant that goes out together, with its own combo charge-out rate. For example, a truck and tag trailer carrying an excavator and a posi track, set up as one combo with one rate. Revenue sits on the combo, not split back to each machine.\n\nOn the day, the operator taps Add prestart and, if combos are set up, can choose Combination. Pick a pre-made combo and a prestart pops up for each item in the combo, all required. Or the operator can create their own combo, which flags to the admins so they can put a rate in for that combo on that job. Combos are set up in Plant > Combos. For how combos are set up, used on the day and rated, see [plant combos](/features/plant-and-equipment/combos).",
    },
    {
      id: "float-fees",
      h2: "Float fees",
      body: "CivDocs float fees put each float on that day's docket, ready to invoice.\n\nFloats are easy to lose track of. Operators forget to log them, 30 days later it's easy to forget, then the float company's invoice turns up and nobody knows where that float was from. Waiting time never got billed, and clients argued because there was no docket for the float.\n\nIn Plant > Float Fees you can create as many float shift charges as you need:\n\n- a flat rate, what you think it'll cost\n- a distance threshold, for example over 40 km, every extra kilometre charged at $10/km\n- waiting time, where the operator enters however many minutes or hours it was\n- a Google Maps distance lookup that works out the driving distance between the two job pins, so floats can be priced on the fly\n\nCivDocs flags when a machine moves between jobs. When the operator logs their hours, it pops up: this machine's moved from this job to this job, do you want to add a float? Floats can also be added from the main dashboard with Add float shift. The float shows on that day's docket, creates its own receipt, and the cost goes onto the job, ready to invoice. Float fees track what you charge the client, not the float company's cost.",
    },
    {
      id: "trucks-and-trailers",
      h2: "Trucks and trailers",
      body: "Plant > Trucks works pretty much the same as Machines (details, rates, documents, service and maintenance history, earnings and upkeep), just for trucks. Your own trucks have a capacity set in cubic metres, used by Truck Tracking to work out each load automatically. Trailers can be added too, for example a dog trailer. Quarry trucks, customers' trucks coming into the quarry to pick up, are saved by rego so they're quick to pick on a quarry docket, and kept separate from your own trucks. See [trucks, trailers and customer quarry trucks](/features/plant-and-equipment/trucks-and-trailers).\n\nLight vehicles covers ute prestarts, odometer readings and kilometre service reminders. See [light vehicles](/features/plant-and-equipment/light-vehicles).",
    },
    {
      id: "plant-and-equipment-settings",
      h2: "Plant and Equipment Settings",
      body: "Plant and Equipment Settings is where the fleet rules are set:\n\n- **Prestart settings:** custom prestarts for different machines, a toggle to require machine photos with every prestart, and a toggle that a fault must have a photo of the fault and a note before it can be submitted.\n- **Service reminders:** set a reminder, for example 100 hours before a machine is due for a service. The reminder is emailed to the mechanic and anyone else on the email list.\n- **Archived machines:** see all archived machines, for example ones that have been sold. All their history is kept, including prestarts, earnings and service records, and archived machines can be restored.\n- **Test and tag register:** a full register to test and tag every piece of equipment in the company. Export it as a CSV, update the dates once testing's done, and re-import it.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "Reece at Glade Civil says CivDocs means they can be certain they aren't missing float fees or attachments.",
    },
    {
      id: "plant-across-the-business",
      h2: "Plant across the business",
      body: "Plant and equipment management sits behind the work of [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors) alike. Machine hours come in from prestarts and the logbook, and machine costs and earnings feed the dashboard and invoicing.",
    },
  ],
  faqs: [
    {
      question: "Can CivDocs show whether a machine is making money?",
      answer: "Yes. Open the machine and go to Earnings and upkeep, then pick any time frame. It shows what the machine earned from what's logged in CivDocs, minus maintenance, servicing, repayments if it's financed, and a rough fuel cost from the fuel burn rate, owned or hired in.",
    },
    {
      question: "How are attachments charged?",
      answer: "Each attachment can be charged at a flat daily rate or an hourly rate. Operators add the attachment in the logbook each time they use it, and it rolls onto the day docket, the job and invoicing at the attachment's rate.",
    },
    {
      question: "How do float fees work in CivDocs?",
      answer: "Set up float shift charges in Plant > Float Fees with a flat rate, an optional distance threshold and per-km rate, and waiting time. A Google Maps lookup works out the distance between job pins. When a machine moves between jobs, CivDocs asks the operator if they want to add a float.",
    },
    {
      question: "How do service reminders work?",
      answer: "In Plant and Equipment Settings, set how far ahead of a service to send the reminder, for example 100 hours before it's due. The reminder is emailed to the mechanic and anyone else on the email list.",
    },
    {
      question: "What happens to a machine's history when it's sold?",
      answer: "Archived machines keep all their history, including prestarts, earnings and service records. You can see them under Plant and Equipment Settings > Archived machines and restore them.",
    },
    {
      question: "Can we bulk upload our fleet?",
      answer: "Yes. In Plant > Machines you can add machines one at a time or bulk upload as many as you want from a CSV, using the template provided.",
    },
  ],
  cta: {
    h2: "Know exactly what every machine is making you",
    body: "Start a 14 day free trial and load your fleet into CivDocs. Or book a call and we'll walk you through machines, attachments, combos and float fees.",
  },
  relatedLinks: [
    {
      href: "/features/plant-and-equipment/machine-profitability",
      title: "Machine profitability",
      text: "Earnings and upkeep shows what each machine earned or lost, owned or hired in.",
    },
    {
      href: "/features/plant-and-equipment/service-reminders",
      title: "Service reminders",
      text: "Service reminder emails before a machine is due by hours, and by kilometres for light vehicles.",
    },
    {
      href: "/features/plant-and-equipment/service-history",
      title: "Service history",
      text: "Planned services on a timeline by hours, recorded by upload or with a service report created in CivDocs.",
    },
    {
      href: "/features/plant-and-equipment/maintenance",
      title: "Maintenance",
      text: "Breakdown repairs and expendables, with costs going into earnings and upkeep.",
    },
    {
      href: "/features/plant-and-equipment/attachments",
      title: "Attachments",
      text: "GPS, UTS, hammers and other attachments charged at a flat daily or hourly rate.",
    },
    {
      href: "/features/plant-and-equipment/float-fees",
      title: "Float fees",
      text: "Float shift charges with distance and waiting time, flagged when a machine moves between jobs.",
    },
    {
      href: "/features/plant-and-equipment/combos",
      title: "Combos",
      text: "Plant that goes out together, like a truck and tag trailer with machines, charged at one combo rate.",
    },
    {
      href: "/features/plant-and-equipment/light-vehicles",
      title: "Light vehicles",
      text: "Light vehicles: ute prestarts, odometer readings and kilometre service reminders.",
    },
    {
      href: "/features/plant-and-equipment/trucks-and-trailers",
      title: "Trucks and trailers",
      text: "Trucks, trailers and customer quarry trucks.",
    },
    {
      href: "/features/plant-and-equipment/machine-service-history-app",
      title: "Machine service history app",
      text: "Phone prestart hours, field service reports and shareable plant packs.",
    },
    {
      href: "/civil-contractors/plant-maintenance-software-australia",
      title: "Plant maintenance software Australia",
      text: "Service history, maintenance, fault alerts and machine profit for civil fleets.",
    },
    {
      href: "/best/plant-maintenance-and-service-history-software-australia",
      title: "Best plant maintenance and service history software",
      text: "Buyer guide comparing CivDocs, Cloudcon, ServiceSheet, MaintainX, Fleetio and Samurai CMMS.",
    },
  ],
  dateModified: '2026-12-27',
};
