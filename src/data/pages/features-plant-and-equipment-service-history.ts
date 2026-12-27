import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentServiceHistory: ContentPageData = {
  slug: "service-history",
  route: "/features/plant-and-equipment/service-history",
  title: "Machine Service History Software with Field Service Reports | CivDocs",
  description: "Keep each machine's planned service history in CivDocs on a timeline by hours. Upload a service sheet, PDF or photo, or create a field service report in CivDocs if you service your own machines.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Service history" },
  ],
  h1: "Machine service history, with field service reports you can create in CivDocs",
  topAnswer: "CivDocs service history keeps the planned service intervals and completed work for each machine on a timeline by hours. It starts at 0 hrs and shows each planned service, such as the 250 hr and 500 hr service, along with where the machine is now. A red outline means a service is overdue. Record a service by uploading a service sheet, PDF or photo, or create a field service report inside CivDocs if you service your own machines.",
  audience: "For Australian plant hire companies and civil contractors who want every planned service for every machine recorded in one place.",
  proof: {
    text: "Service history and maintenance are two different things in CivDocs. Service history is the planned services. Breakdown repairs and expendables sit separately under maintenance.",
  },
  screenshot: {
    src: "/images/pages/service-history-timeline-and-options.webp",
    alt: "CivDocs service history timeline for a machine, showing 0 hrs, an overdue 250 hr service outlined in red, the machine now at 310 hrs and the 500 hr service, beside the Add Service Record choice of Upload File / Photo or Create Service Report",
    caption: "The service history timeline, and the two ways to record a service: upload a file or photo, or create a service report in CivDocs.",
    width: 1440,
    height: 900,
  },
  sections: [
    {
      id: "service-history-and-maintenance-are-different",
      h2: "Service history and maintenance are two different things",
      body: "Service history is for planned services, the ones that come around every set number of hours. [Maintenance](/features/plant-and-equipment/maintenance) is for breakdown repairs, the unscheduled work when something fails, plus expendables like fuel and cutting edges.\n\nKeeping them apart means the service timeline stays a clean record of scheduled servicing, and a blown hose or a set of tyres doesn't get mixed in with it.\n\n| | Service history | Maintenance |\n|---|---|---|\n| What it records | Planned service intervals and completed services | Breakdown repairs and expendables |\n| How it looks | A timeline by hours, from 0 hrs | A list of repair records, plus an Expendables tab |\n| How it's recorded | Upload a service sheet, PDF or photo, create a service report in CivDocs, or tick it off | Add a maintenance record or an expense, with costs and receipts |",
    },
    {
      id: "the-service-history-timeline",
      h2: "The service history timeline",
      body: "Open a machine and go to Service history. The timeline reads from the top down:\n\n- **0 hrs:** the start of the hour meter.\n- **Each planned service:** for example 250 hr service and 500 hr service, each with an Add service history button and a tick.\n- **Machine now:** where the machine is up to, for example 310 hrs.\n\nA service the machine has gone past without being recorded gets a red outline, so an overdue service stands out straight away. In the example above, the machine is at 310 hrs and the 250 hr service is outlined in red.\n\nService intervals and service reminders are set up in Plant > Plant Settings. For how reminder emails work, see [plant service reminders](/features/plant-and-equipment/service-reminders).",
    },
    {
      id: "three-ways-to-record-a-service",
      h2: "Three ways to record a service",
      body: "On any service in the timeline, click Add service history. You get two options, and the tick beside it gives you a third.\n\n| Option | Use it when |\n|---|---|\n| Upload File / Photo | The dealer or mechanic gave you a service sheet, PDF or photo. Upload it with the service type, date conducted, machine hours at service and service cost |\n| Create Service Report | You service your own machines. Fill in the full field service form in CivDocs and it becomes the service record |\n| The tick | The service was done and you don't need to attach anything. The tick marks it as serviced without an upload |",
    },
    {
      id: "create-a-service-report-in-civdocs",
      h2: "Create a service report in CivDocs",
      body: "If your own mechanics do the servicing, you don't need a separate service sheet. Choose Create Service Report and fill in the full field service form in CivDocs. It's a proper field service report, with the job details, the machine, the work done, parts and sign-off.\n\n| Part of the form | What you fill in |\n|---|---|\n| Header / job info | Field service number or service ID, date conducted, equipment owner, address, contact name, contact phone, prepared by (technician), service provider and invoice number |\n| Machine details | Asset number, machine hours at service, service type (such as 250hr, 500hr, annual, repair, inspection or other), work category (maintenance, repair or inspection), item description, parts cost, labour cost and service cost. Leave the service cost blank to total parts and labour |\n| Work performed | Description of work, for example engine oil and filter changed, hydraulic filter replaced, greased all points |\n| Defects and parts | Devices or parts replaced, and devices or parts needing to be ordered |\n| Completion / sign-off | Work completed, technician name and technician signature |\n\nCivDocs turns the form into a field service report PDF, so the record can be opened and read like any other service sheet.",
      screenshot: {
        src: "/images/pages/service-history-create-service-report-screen.webp",
        alt: "CivDocs Create Service Report form showing the header and job info fields: field service number, date conducted, equipment owner, address, contact name, contact phone, prepared by and service provider",
        caption: "The Create Service Report form, for businesses that service their own machines.",
        width: 1440,
        height: 900,
      },
    },
    {
      id: "upload-an-existing-service-sheet",
      h2: "Upload an existing service sheet, PDF or photo",
      body: "If a dealer or outside mechanic serviced the machine, choose Upload File / Photo. Pick the service type, enter the date conducted, the machine hours at service and the service cost, then attach the service sheet, PDF or photo.\n\nOlder service history can also be brought in from a CSV, or from a Plant and Equipment Register spreadsheet.",
    },
    {
      id: "service-costs-in-earnings-and-upkeep",
      h2: "Service costs go into earnings and upkeep",
      body: "The cost recorded against a service goes into the machine's Earnings and upkeep, along with repair and expendable costs. That means the profit or loss for each machine includes what you've spent servicing it. See [machine profitability](/features/plant-and-equipment/machine-profitability).",
    },
    {
      id: "service-history-on-the-plant-pack-link",
      h2: "Service history on the plant pack link",
      body: "When an engineer or client needs a machine's paperwork, the plant pack link sent to them shows the machine's latest service, which they can view or download. A service report created in CivDocs opens as a PDF. Machine documents are covered in [machine documents](/features/forms-and-safety/machine-documents).",
    },
    {
      id: "trucks-light-vehicles-and-who-can-add-records",
      h2: "Trucks, light vehicles and who can add records",
      body: "Trucks and light vehicles have service history as well as machines. Trucks use a timeline by kilometres. See [trucks and trailers](/features/plant-and-equipment/trucks-and-trailers) and [light vehicles](/features/plant-and-equipment/light-vehicles).\n\nAdmins and mechanics can add service records.\n\nIf a machine is sold, archive it. Archived machines keep all their history, including service records, and can be restored from Plant and Equipment Settings > Archived machines.",
    },
  ],
  faqs: [
    {
      question: "What is service history in CivDocs?",
      answer: "Service history is the planned service intervals and completed work for a machine. It shows as a timeline by hours, starting at 0 hrs, with each planned service such as the 250 hr and 500 hr service, and where the machine is now.",
    },
    {
      question: "What is the difference between service history and maintenance in CivDocs?",
      answer: "Service history is for planned services. Maintenance is for breakdown repairs, such as failed components, tyres and electrical faults, and for expendables like fuel and cutting edges. They are kept separately.",
    },
    {
      question: "Can we create our own service report in CivDocs?",
      answer: "Yes. Click Add service history and choose Create Service Report, then fill in the full field service form, including the work done, parts, costs and technician sign-off. CivDocs turns it into a field service report PDF. This suits businesses that service their own machines.",
    },
    {
      question: "Can we upload a service sheet from a dealer or mechanic?",
      answer: "Yes. Click Add service history and choose Upload File / Photo to upload an existing service sheet, PDF or photo, with the service type, date conducted, machine hours at service and service cost.",
    },
    {
      question: "Can we mark a service as done without uploading anything?",
      answer: "Yes. The tick beside Add service history marks the service as serviced without uploading anything.",
    },
    {
      question: "How do we know a service is overdue?",
      answer: "A service the machine has gone past without being recorded gets a red outline on the service history timeline.",
    },
    {
      question: "Where are service intervals and reminders set up?",
      answer: "In Plant > Plant Settings. Service reminder emails go out before a machine is due for a service.",
    },
    {
      question: "Do service costs count towards machine profitability?",
      answer: "Yes. Service costs go into the machine's Earnings and upkeep, along with repair and expendable costs.",
    },
    {
      question: "Who can add service history records?",
      answer: "Admins and mechanics.",
    },
    {
      question: "Do trucks and light vehicles have service history?",
      answer: "Yes. Trucks and light vehicles have service history as well as machines, and trucks use a timeline by kilometres.",
    },
  ],
  cta: {
    h2: "Keep every planned service on record",
    body: "Start a 14 day free trial and set up service history for your machines. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/plant-and-equipment/maintenance",
      title: "Maintenance",
      text: "Breakdown repairs and expendables, kept separate from scheduled services.",
    },
    {
      href: "/features/plant-and-equipment/service-reminders",
      title: "Service reminders",
      text: "Reminder emails before a machine is due for a service by hours, or a ute by kilometres.",
    },
    {
      href: "/features/plant-and-equipment/machine-profitability",
      title: "Machine profitability",
      text: "Earnings and upkeep takes servicing, repairs and expendables off what each machine earned.",
    },
    {
      href: "/features/plant-and-equipment",
      title: "Plant and equipment",
      text: "Machines, trucks, attachments, combos and float fees in one place.",
    },
    {
      href: "/case-studies/jal-civil-earthworks",
      title: "Customer story",
      text: "How JAL Civil Earthworks moved prestarts, day dockets and service history off paper.",
    },
  ],
  dateModified: "2026-12-27",
};
