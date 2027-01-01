import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentLightVehicles: ContentPageData = {
  slug: "light-vehicles",
  route: "/features/plant-and-equipment/light-vehicles",
  title: "Ute & Light Vehicle Prestart App with Kilometre Service Reminders | CivDocs",
  description: "Run digital prestarts on company utes and cars with odometer readings, instant mechanic fault alerts, kilometre-based service reminders and weekly recurring forms.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Light Vehicles" },
  ],
  h1: "Ute and light vehicle prestart app with kilometre service tracking",
  topAnswer: "CivDocs Plant > Light Vehicles keeps every company ute and car in one register with assigned drivers, digital prestarts that capture the odometer reading, instant fault alerts to the mechanic and kilometre-based service reminders. You can also set a weekly ute prestart as a recurring form that blocks the driver's timesheet until it is done.",
  audience: "For civil contractors and plant hire fleets whose company utes go over their service intervals and rack up unreported faults.",
  proof: {
    text: "Every ute prestart captures the odometer reading, alerts the mechanic immediately on faults and triggers kilometre service reminders before a vehicle goes overdue.",
  },
  screenshot: {
    src: "/images/device/d-light-vehicles.webp",
    alt: "CivDocs Plant Light Vehicles register showing utes, assigned drivers, odometer and next service",
    caption: "CivDocs Plant Light Vehicles register showing utes, assigned drivers, odometer and next service",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "ute-problems",
      h2: "Why company utes get neglected until they break down",
      body: "Most civil companies track hours closely on their yellow gear, while company utes and cars fall through the cracks:\n\n- Utes go thousands of kilometres past their service because nobody checks the odometer.\n- Drivers never do prestarts on light vehicles.\n- Faults go unreported until a tyre blows, brakes grind or the ute ends up on the back of a tilt tray.",
    },
    {
      id: "what-light-vehicles-tracks",
      h2: "What Plant > Light Vehicles tracks for every ute and car",
      body: "| Feature | How it works in CivDocs |\n|---|---|\n| Assigned driver | Assign each company car or ute to the person who drives it |\n| Digital prestarts with odometer | Drivers pick their vehicle, enter the odometer reading, work through the checklist and sign off |\n| Fault alerts | Any fault marked on a prestart works just like a machine fault: it alerts the mechanic and stays visible on the dashboard until fixed |\n| Kilometre service intervals | Set service intervals by kilometres so both the admin and the mechanic get a reminder when a service is due |\n| Documents and history | Upload each vehicle's risk assessment and keep its service history in one place. Light vehicles have [service history](/features/plant-and-equipment/service-history) and [maintenance](/features/plant-and-equipment/maintenance) as well |\n| Weekly recurring enforcement | Pair with [recurring forms](/features/forms-and-safety) so a weekly ute prestart blocks the driver's timesheet until completed |",
      screenshot: {
        src: "/images/device/m-ute-prestart.webp",
        alt: "CivDocs ute prestart on a phone with the odometer reading entered",
        caption: "CivDocs ute prestart on a phone with the odometer reading entered",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "how-to-set-up-and-run",
      h2: "How to add a light vehicle and run a ute prestart",
      body: "**Adding a light vehicle (admin):**\n\n1. Go to **Plant > Light Vehicles** and add the vehicle.\n2. Assign it to the person who drives it.\n3. Set the service interval in kilometres.\n4. Upload the risk assessment and existing service history.\n\n**Doing a light vehicle prestart (driver):**\n\n1. Start a prestart and pick the vehicle.\n2. Enter the current odometer reading.\n3. Work through the checklist and mark any faults.\n4. Sign off.\n\nWant to make sure every driver actually does their weekly ute check? Set it up under [recurring forms](/features/forms-and-safety) so it blocks their timesheet until submitted.",
    },
  ],
  faqs: [
    {
      question: "Can we make a weekly ute prestart mandatory before drivers log their hours?",
      answer: "Yes. Using CivDocs recurring forms, you can set a weekly ute prestart (for example every Monday) that blocks the driver from starting their timesheet, ending their timesheet or logging hours until it is completed.",
    },
    {
      question: "How are light vehicle service reminders triggered?",
      answer: "You set service intervals in kilometres for each vehicle. Because drivers enter the odometer reading on each prestart, both the admin and the mechanic receive a reminder when a service is due.",
    },
    {
      question: "What happens when a driver logs a fault on a company ute?",
      answer: "It works the same way as a machine fault: it alerts the mechanic straight away and stays visible on the dashboard until it is fixed.",
    },
    {
      question: "Can we store risk assessments and service records for utes too?",
      answer: "Yes. Each light vehicle page holds its assigned driver, risk assessment, service interval, service history, prestart log and faults.",
    },
  ],
  cta: {
    h2: "Get your company utes onto digital prestarts",
    body: "Start a free trial or book a quick walkthrough to set up Light Vehicles, odometer service reminders and weekly ute prestarts.",
  },
  relatedLinks: [
    {
      href: "/features/plant-and-equipment",
      title: "Plant and equipment hub",
      text: "Overview of Machines, Trucks, Combos, Attachments, Light Vehicles and Float Fees.",
    },
    {
      href: "/features/forms-and-safety",
      title: "Recurring forms",
      text: "Block timesheets until weekly ute prestarts or monthly safety forms are done.",
    },
    {
      href: "/features/prestarts/fault-reporting",
      title: "Fault reporting",
      text: "How prestart faults alert the mechanic and stay on the dashboard until closed.",
    },
    {
      href: "/features/plant-and-equipment/service-reminders",
      title: "Service reminders",
      text: "Automated service alerts across machines and fleet vehicles.",
    },
    {
      href: "/features/plant-and-equipment/service-history",
      title: "Service history",
      text: "Planned services and completed work for each machine, truck and light vehicle.",
    },
    {
      href: "/features/plant-and-equipment/maintenance",
      title: "Maintenance",
      text: "Breakdown repairs and expendables.",
    },
  ],
  dateModified: '2026-12-27',
};
