import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentServiceReminders: ContentPageData = {
  slug: "service-reminders",
  route: "/features/plant-and-equipment/service-reminders",
  title: "Plant Service Reminder Software: Reminders by Hours or Kilometres | CivDocs",
  description: "Set plant service reminders in CivDocs, for example 100 hours before a machine is due, emailed to the mechanic and anyone on the list. Light vehicles get reminders by kilometres, and services due show on the dashboard.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Service reminders" },
  ],
  h1: "Plant service reminders by machine hours or ute kilometres",
  topAnswer: "CivDocs plant service reminders tell you before a service is due. Set how far ahead to send the reminder, for example 100 hours before a machine is due, and the mechanic and anyone else on the email list get an email saying it's coming up. Light vehicles get service reminders by kilometres, and services due show on the dashboard.",
  audience: "For Australian plant hire companies and civil contractors who don't want machines or utes running past their service.",
  proof: {
    text: "\"Out of everything we've tried, CivDocs is the best system out there.\"",
    attribution: "Cirsty, Bono's Excavations",
  },
  screenshot: {
    src: "/images/pages/wave2-custom-prestarts.webp",
    alt: "CivDocs Plant and equipment settings, with Service reminder listed beside Pre-starts, Archived machines and Test and tag",
    caption: "Plant and equipment settings, where service reminders are set for the fleet.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "services-missed-because-nobody-tracked-the-hours",
      h2: "Services missed because nobody tracked the hours",
      body: "Services got missed because nobody tracked the hours, and utes went way over their service because nobody tracked the kilometres. By the time anyone noticed, the machine or ute was already overdue.\n\nCivDocs emails the people who need to know before the service is due, by hours for machines and by kilometres for light vehicles.",
    },
    {
      id: "machine-service-reminders",
      h2: "Machine service reminders",
      body: "Service reminders are set in Plant and Equipment Settings > Service reminders.\n\n1. Go to Plant and Equipment Settings > Service reminders.\n2. Set how many hours before the service is due to send the reminder, for example 100 hours.\n3. Add the mechanic's email and anyone else who needs it.\n\nFor example, 100 hours before a machine is due for a service, everyone on the email list gets an email saying it's coming up. Add as many emails as you want. The reminder is emailed to the mechanic and anyone else on the list.",
    },
    {
      id: "light-vehicle-service-reminders-by-kilometres",
      h2: "Light vehicle service reminders by kilometres",
      body: "Light vehicles, such as company cars and utes, have service intervals set by kilometres, so nobody forgets to get the car serviced. The admin and the mechanic get the reminder when it's due.\n\nTo set one up, go to Plant > Light Vehicles, add the vehicle, assign it to the person who drives it and set the service interval in kilometres. Drivers enter the odometer reading when they do a light vehicle prestart.",
    },
    {
      id: "machines-utes-and-attachments-what-gets-reminders",
      h2: "Machines, utes and attachments: what gets reminders",
      body: "| Equipment | Service reminder |\n|---|---|\n| Machines | By hours, for example 100 hours before the service is due, emailed to the mechanic and anyone on the email list |\n| Light vehicles | By kilometres, with the reminder going to the admin and the mechanic when it's due |\n| Attachments | Service, maintenance and calibration records can be kept, but there are no due dates or reminders for attachments yet |",
    },
    {
      id: "services-due-on-the-dashboard-and-the-machine-page",
      h2: "Services due on the dashboard and the machine page",
      body: "The [owner dashboard](/features/dashboard) lists services due and open faults: machines overdue for a service by hours or kilometres, plus faults raised on [prestarts](/features/prestarts). Faults are covered in [plant fault reporting](/features/prestarts/fault-reporting).\n\nEach machine's page in [plant and equipment](/features/plant-and-equipment) shows its prestart history, faults, service reminders and hours, plus its [service history](/features/plant-and-equipment/service-history) and [maintenance](/features/plant-and-equipment/maintenance), which are kept separately. A machine's page can flag a service overdue and show when the next service is due.",
      screenshot: {
        src: "/images/pages/features-plant-and-equipment-detail.webp",
        alt: "CivDocs machine page for GRD-019 showing current hours, next service due at 2,000 hours and a Service overdue flag",
        caption: "A machine page shows its current hours and when the next service is due.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "service-history-kept-when-a-machine-is-sold",
      h2: "Service history kept when a machine is sold",
      body: "Archived machines, for example ones that have been sold, keep all their history, including prestarts, earnings and service records. They can be restored from Plant and Equipment Settings > Archived machines.\n\nService reminders are used by [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors) to get services and faults dealt with before they turn into downtime.",
    },
  ],
  faqs: [
    {
      question: "How do machine service reminders work in CivDocs?",
      answer: "In Plant and Equipment Settings > Service reminders, set how many hours before the service is due to send the reminder, for example 100 hours. Everyone on the email list, such as the mechanic, gets an email saying it's coming up.",
    },
    {
      question: "How many people can get the service reminder email?",
      answer: "As many as you want. Add the mechanic's email and anyone else who needs it.",
    },
    {
      question: "Do utes get service reminders?",
      answer: "Yes. Light vehicles have service intervals set by kilometres, and the admin and the mechanic get the reminder when it's due.",
    },
    {
      question: "Where can I see which machines are overdue for a service?",
      answer: "On the dashboard, which lists services due and open faults, including machines overdue for a service by hours or kilometres. Each machine's page also shows its service reminders and service history.",
    },
    {
      question: "Do attachments get service reminders?",
      answer: "Not yet. Service, maintenance and calibration records can be kept for attachments, but there are no due dates or reminders for attachments.",
    },
  ],
  cta: {
    h2: "Stop machines and utes running past their service",
    body: "Start a 14 day free trial and set up service reminders for your machines and light vehicles. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/plant-and-equipment/service-history",
      title: "Service history",
      text: "Record each planned service by uploading a service sheet or creating a service report in CivDocs.",
    },
    {
      href: "/features/plant-and-equipment/maintenance",
      title: "Maintenance",
      text: "Breakdown repairs and expendables, kept separate from scheduled services.",
    },
    {
      href: '/case-studies/jal-civil-earthworks',
      title: 'Customer story',
      text: 'How JAL Civil Earthworks moved prestarts and day dockets off paper.',
    },
    {
      href: '/best/fleet-maintenance-software-civil-plant-australia',
      title: 'Best fleet maintenance software for civil plant in Australia',
      text: 'Buyer guide comparing fleet maintenance software for civil plant, with CivDocs listed first.',
    },
  ],
  dateModified: '2026-12-27',
};
