import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentAttachments: ContentPageData = {
  slug: "attachments",
  route: "/features/plant-and-equipment/attachments",
  title: "Attachment Hire Charges for GPS, Hammers and More | CivDocs",
  description: "Set up attachment charges in CivDocs at a flat daily rate or an hourly rate. Operators add GPS, hammers, UTS and other attachments in the logbook, and they roll onto the day docket, the job and invoicing.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Attachments" },
  ],
  h1: "Attachment hire charges for GPS, hammers, UTS and more",
  topAnswer: "CivDocs keeps every attachment in one list, from GPS and UTS (robotic total stations) to hammers and posi track mowers. Each one is charged at a flat daily rate or an hourly rate. Operators add the attachment in the logbook each time they use it, and it rolls onto the day docket, the job and invoicing at the attachment's rate.",
  audience: "For Australian plant hire companies that charge for attachments and don't want the hours missed.",
  proof: {
    text: "\"Perfect for tracking UTS/GPS and float movements.\"",
    attribution: "Reece, Glade Civil",
  },
  screenshot: {
    src: "/images/device/d-attachments.webp",
    alt: "CivDocs Plant Attachments list showing GPS, UTS and hammers with daily or hourly rates",
    caption: "CivDocs Plant Attachments list showing GPS, UTS and hammers with daily or hourly rates",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "attachment-revenue-that-never-got-charged",
      h2: "Attachment revenue that never got charged",
      body: "Attachments were a big source of lost revenue. Hammer hours never got charged because nobody wrote them down, and it was hard to know which machine the GPS or hammer was on.\n\nIn CivDocs the operator adds the attachment in the logbook on the day, and it rolls onto the day docket.",
    },
    {
      id: "setting-up-attachments-and-rates",
      h2: "Setting up attachments and rates",
      body: "Attachments are set up in Plant > Attachments. You can add any attachment, for example a mower attachment for a posi track, GPS, a UTS (robotic total station), hammers, whatever it is.\n\n1. Go to Plant > Attachments and add an attachment.\n2. Set a flat daily rate or an hourly rate.\n3. Save.\n\nAll your attachments sit in one list, and you can click in to change the rates. Attachments can also be dry hired out to people.\n\n| Attachment | Example of how it's charged |\n|---|---|\n| Hammer | Hourly rate, for example 4 hours on the hammer for the day |\n| GPS | Flat daily rate or hourly rate |\n| UTS (robotic total station) | Flat daily rate or hourly rate |\n| Mower attachment for a posi track | Flat daily rate or hourly rate |",
    },
    {
      id: "how-operators-charge-an-attachment-on-the-day",
      h2: "How operators charge an attachment on the day",
      body: "In the [logbook](/features/logbook), attachments are the step after logging hours. If the operator used an attachment, they add it, enter how long it was used, or the day if it's a flat rate, and it lands on the day docket and the job automatically.\n\nFor example, if someone logs 10 hours on a grader with UTS, they can add the grader and the UTS attachment as well. When you go to do your invoicing, you select it all and it pushes through as an invoice.\n\nFloat shifts are also added from the attachments section of the logbook. See [float fee charges](/features/plant-and-equipment/float-fees).",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs logbook on a phone with a UTS attachment added for the day",
        caption: "CivDocs logbook on a phone with a UTS attachment added for the day",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "from-the-docket-to-the-invoice",
      h2: "From the docket to the invoice",
      body: "The attachment rolls straight onto the [day docket](/features/logbook/day-dockets), the job and [invoicing](/features/invoicing) at the attachment's rate. From the job, Create invoice and Add line item pull through everything from the logbook, including attachments.\n\nOn big sites using master day dockets, the admin can add attachments when creating the master docket at the end of the day.",
    },
    {
      id: "service-and-calibration-records",
      h2: "Service and calibration records",
      body: "Each attachment keeps its own service history and maintenance records, for example a hammer. GPS equipment keeps maintenance and calibration records. These are records only, with no due dates or reminders. For service reminders on machines and utes, see [plant service reminders](/features/plant-and-equipment/service-reminders).",
    },
    {
      id: "attachments-as-part-of-plant-and-equipment",
      h2: "Attachments as part of plant and equipment",
      body: "Attachments are one of the tabs in [plant and equipment](/features/plant-and-equipment), alongside Machines, Trucks, Combos, Light Vehicles, Site Equipment and Float Fees. They're used by [plant hire companies](/plant-hire) charging wet hire on clients' jobs, and by [civil contractors](/civil-contractors) who also do hourly hire.",
    },
  ],
  faqs: [
    {
      question: "How are attachments charged in CivDocs?",
      answer: "Each attachment can be charged at a flat daily rate or an hourly rate. Operators add the attachment in the logbook each time they use it, and it rolls onto the day docket, the job and invoicing at the attachment's rate.",
    },
    {
      question: "What attachments can we add?",
      answer: "Any attachment, for example a mower attachment for a posi track, GPS, a UTS (robotic total station) or hammers.",
    },
    {
      question: "Can attachments be dry hired out?",
      answer: "Yes. Attachments can be dry hired out to people.",
    },
    {
      question: "Can we keep GPS calibration records?",
      answer: "Yes. Each attachment keeps service history and maintenance records, and GPS equipment keeps maintenance and calibration records. These are records only, with no due dates or reminders.",
    },
    {
      question: "Can we change an attachment's rate?",
      answer: "Yes. Go to Plant > Attachments, click the attachment, change the rate and save.",
    },
  ],
  cta: {
    h2: "Stop missing attachment charges",
    body: "Start a 14 day free trial and set up your GPS, hammers and other attachments with their rates. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/case-studies/glade-civil',
      title: 'Customer story',
      text: 'How Glade Civil tracks machine profitability, servicing and float fees.',
    },
  ],
  dateModified: '2026-12-24',
};
