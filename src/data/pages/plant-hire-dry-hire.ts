import type { ContentPageData } from '@/data/pages/types';

export const plantHireDryHire: ContentPageData = {
  slug: "dry-hire",
  route: "/plant-hire/dry-hire",
  title: "Dry Hire Software for Plant Hire: Schedule Machines and Charge the Job | CivDocs",
  description: "CivDocs helps plant hire companies schedule dry hire. Drag machines and attachments onto a job in scheduling, and they're added to the job's revenue automatically, so dry hire charges are there at invoicing.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Plant hire", href: "/plant-hire" },
    { name: "Dry hire" },
  ],
  h1: "Dry hire software for plant hire companies",
  topAnswer: "CivDocs helps plant hire companies manage dry hire, where a machine or attachment goes out without an operator. In scheduling, you drag the job on and drop machines and attachments onto it. Scheduling a machine or attachment on a job adds it to the job's revenue automatically, so the dry hire charges are already there at invoicing time.",
  audience: "For Australian plant hire companies that hire machines and attachments out without an operator.",
  proof: {
    text: "\"Perfect for tracking UTS/GPS and float movements.\"",
    attribution: "Reece, Glade Civil",
  },
  screenshot: {
    src: "/images/pages/wave2-scheduling.webp",
    alt: "CivDocs Scheduling month view for December 2026, with employees and machines listed beside the calendar and two events on the board",
    caption: "The Scheduling board, with employees and machines ready to drop onto jobs.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "dry-hire-booked-on-a-whiteboard",
      h2: "Dry hire booked on a whiteboard",
      body: "Dry hire means the machine or attachment goes out without an operator.\n\nBefore CivDocs, a lot of that lived on a whiteboard in the office that nobody else could see, with machines sitting in the yard while a job was crying out for one, because nobody was sure where the fleet was. Charges for dry hire were easy to miss when invoicing came around.",
    },
    {
      id: "scheduling-dry-hire-in-civdocs",
      h2: "Scheduling dry hire in CivDocs",
      body: "Scheduling shows where every job, project and person is for the week, in month, week and day views. The whole thing is drag and drop.\n\n1. Open [scheduling](/features/scheduling) and pick the month, week or day view.\n2. Drag the job onto the board.\n3. Drag the machines and attachments into the job. You can schedule people, machines, toolkits, subcontractors, light vehicles and trucks too.\n4. If a warning pops up, for example someone on approved leave, change it or sort it out before releasing.\n5. Click Release, or Release all, to send the schedule. Nothing goes out until you release it.\n\nScheduling a machine or attachment on a job adds it to the job's revenue automatically, so dry hire charges are already there at invoicing time.",
    },
    {
      id: "machines-attachments-and-site-equipment-on-dry-hire",
      h2: "Machines, attachments and site equipment on dry hire",
      body: "Not everything hired out is charged the same way. Here's what CivDocs does for each.\n\n| Hired out | Dry hire in CivDocs | Charged through CivDocs? |\n|---|---|---|\n| Machines | Scheduled onto the job in scheduling, which adds it to the job's revenue automatically | Yes, the dry hire charge is there at invoicing time |\n| Attachments | Attachments can be dry hired out to people, and scheduling an attachment on a job adds it to the job's revenue automatically | Yes, at invoicing time |\n| Site equipment, such as DPUs, jumping jacks and water trailers | Site equipment can be marked as dry hired | No. Site equipment can't be charged out to a client through CivDocs |\n\nAttachments are charged at a flat daily rate or an hourly rate. More on attachment rates is on [attachment hire charges](/features/plant-and-equipment/attachments).",
    },
    {
      id: "from-the-dry-hire-booking-to-the-invoice",
      h2: "From the dry hire booking to the invoice",
      body: "Because the dry hire charge is added to the job's revenue when the machine or attachment is scheduled, it's sitting on the [plant hire job](/features/jobs) ready to invoice. At invoicing time, open the job, click Create invoice, pick the date range and click Select all. The invoice lands in Xero, MYOB or QuickBooks as a draft. See [plant hire invoicing at the end of the month](/plant-hire/end-of-month-invoicing).\n\nIf the same client has agreed rates, [per-client charge out rates](/plant-hire/client-rates) can be set up for machines and labour. For wet hire days, where the machine goes out with an operator, see [wet hire dockets](/plant-hire/wet-hire-dockets).",
      screenshot: {
        src: "/images/pages/wave2-jobs.webp",
        alt: "CivDocs Plant Hire Jobs list showing machines, hours, revenue, Open Job and Create Invoice",
        caption: "Plant hire jobs with hours, revenue and a Create Invoice button on each job.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "seeing-where-the-fleet-is",
      h2: "Seeing where the fleet is",
      body: "Scheduling has month, week and day views, so you can plan the fleet a month out, fine-tune the week, or drill into one busy day. Click into a job for a detailed view of it. The [plant hire jobs](/features/jobs) list shows each job's machines, hours and revenue.\n\nDry hire is one part of [CivDocs for plant hire companies](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "What is dry hire?",
      answer: "Dry hire is when a machine or attachment is hired out without an operator. The client runs it themselves, and the hire company charges for the hire.",
    },
    {
      question: "How does CivDocs charge dry hire?",
      answer: "Scheduling a machine or attachment on a job adds it to the job's revenue automatically, so dry hire charges are already there at invoicing time.",
    },
    {
      question: "Can attachments be dry hired?",
      answer: "Yes. Attachments can be dry hired out to people, and scheduling an attachment on a job adds it to the job's revenue automatically.",
    },
    {
      question: "Can site equipment be charged as dry hire?",
      answer: "No. Site equipment can be marked as dry hired, but it can't be charged out to a client through CivDocs.",
    },
    {
      question: "Does scheduling warn about clashes?",
      answer: "Yes. Scheduling warns you if someone is on approved leave, and warns you if someone's already scheduled on another job that day, and lets you split them between the two jobs.",
    },
    {
      question: "Where does the dry hire invoice go?",
      answer: "The invoice is created from the job and lands in Xero, MYOB or QuickBooks as a draft, so you can check it and send it from your accounting software.",
    },
  ],
  cta: {
    h2: "Schedule dry hire and have the charges ready to invoice",
    body: "Start a 14 day free trial and schedule your next dry hire job in CivDocs. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
