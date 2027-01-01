import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentServiceHistory: ContentPageData = {
  "slug": "service-history",
  "route": "/features/plant-and-equipment/service-history",
  "title": "Machine Service History & Maintenance History Software | CivDocs",
  "description": "Track machine service history and custom service intervals such as 250, 500 or 1,000 hours, PDF field service reports, CSV/Excel import and full service history PDF export in CivDocs.",
  "breadcrumb": [
    {
      "name": "CivDocs",
      "href": "/"
    },
    {
      "name": "Features"
    },
    {
      "name": "Plant and equipment",
      "href": "/features/plant-and-equipment"
    },
    {
      "name": "Machine service history and planned service schedules, with built-in field service reports"
    }
  ],
  "h1": "Machine service history and planned service schedules, with built-in field service reports",
  "topAnswer": "**Quick answer:** CivDocs keeps a full planned service history and service schedule for every machine, truck and light vehicle on a visual timeline by engine hours or kilometres. Record services by ticking them off, uploading an existing PDF or photo, or creating a Field Service Report PDF inside CivDocs. Bulk import old service records from CSV or Excel (.xlsx), export a machine's full service history as a PDF for audits and resale, and share the latest service through the Plant Pack link.",
  "sections": [
    {
      "id": "service-history-and-maintenance-history-are-kept-separate",
      "h2": "Service history and maintenance history are kept separate",
      "body": "In CivDocs, **Service history** and **Maintenance** live on two separate tabs on every machine's page so planned servicing never gets buried in breakdown invoices:\n\n- **Service history** covers planned service schedules with custom intervals (such as 250, 500, 1,000 hour or any custom interval, plus annual services) and completed field service reports on an hour or kilometre timeline.\n- **Maintenance** covers unscheduled breakdown repairs (failed components, tyres, electrical work, injectors) and expendables (fuel, cutting edges, ripper tines, cleaning products and custom categories).\n\nBoth tabs sit together on the machine's page and flow into **Earnings and upkeep** so you see true machine profit.",
      "screenshot": {
        "src": "/images/device/m-dashboard-home.webp",
        "alt": "CivDocs mobile dashboard showing Services Due Soon for GRD-019",
        "caption": "CivDocs mobile dashboard showing Services Due Soon for GRD-019",
        "width": 940,
        "height": 2000,
        "device": "phone"
      },
    },
    {
      "id": "the-planned-service-schedule-timeline",
      "h2": "The planned service schedule timeline",
      "body": "Open any machine under **Plant > Machines** and click **Service history**. You see a timeline starting at **0 hrs** (start of the hour meter) with each planned interval (for example, **250 hr service**, **500 hr service** or **1,000 hr service**, or any custom interval you set), where the machine sits right now based on daily prestart hours (for example, **Machine now 310 hrs**), and a **red outline** on any service that is overdue.\n\nTrucks and light vehicles track their service history timeline by **kilometres**, updated from the odometer reading entered on prestarts, with km intervals set per vehicle. Service intervals and reminder lead times (such as 100 hours before due) are configured in **Plant > Plant Settings**."
    },
    {
      "id": "three-ways-to-record-a-completed-service",
      "h2": "Three ways to record a completed service",
      "body": "Each planned service on the timeline gives mechanics and admins three options:\n\n1. **Tick it as done:** Mark the service completed without uploading a file.\n2. **Upload File / Photo:** Upload an existing mechanic service sheet, PDF or photo, and enter the service type, date conducted, machine hours at service and service cost.\n3. **Create Service Report:** Fill in the full Field Service Report form directly inside CivDocs and turn it into a PDF attached to the timeline."
    },
    {
      "id": "create-a-field-service-report-pdf-inside-civdocs",
      "h2": "Create a Field Service Report PDF inside CivDocs",
      "body": "If your own mechanic or workshop services your fleet, you do not need separate paper books or PDF tools. **Create Service Report** captures:\n\n- **Header and job info:** field service # / service ID, date conducted, equipment owner, address, contact name, contact phone, prepared by (technician), service provider and invoice number.\n- **Machine and cost details:** asset number, machine hours at service, service type (250hr, 500hr, annual, repair, inspection or other), work category (maintenance, repair or inspection), item description, parts cost, labour cost and service cost (leave blank to auto-total parts and labour).\n- **Work performed:** detailed description of the service work completed.\n- **Defects and parts:** devices or parts replaced, and devices or parts needing to be ordered.\n- **Completion and sign-off:** work completed confirmation, technician name and technician signature.\n\nOnce saved, CivDocs turns the form into a **field service report PDF** that can be opened straight from the timeline via **View service history**.",
      "screenshot": {
        "src": "/images/device/d-service-report.webp",
        "alt": "CivDocs Create Service Report form with service number, date and machine hours",
        "caption": "CivDocs Create Service Report form with service number, date and machine hours",
        "width": 1600,
        "height": 1064,
        "device": "desktop"
      }
    },
    {
      "id": "import-old-service-history-export-records-and-share-plant-packs",
      "h2": "Import old service history, export records and share plant packs",
      "body": "- **Bulk import old records:** Bring your historical records in from a **CSV** file or from the **Plant and Equipment Register (.xlsx)** workbook so you start with your full history on day one.\n- **Export service history as a PDF:** Export a machine's full service history as a PDF, which is useful for audits, client checks and resale.\n- **Plant Pack link:** Tap **Export data** on a machine to send a public CivDocs link by SMS or email showing the machine's latest service (viewable and downloadable as a PDF when created in CivDocs), along with its risk assessment, operator's manual and insurances.\n- **Archived machines keep their records:** When you sell a machine and archive it in **Plant > Plant Settings > Archived machines**, CivDocs keeps all of its prestarts, earnings and service records, and you can restore it anytime."
    },
    {
      "id": "service-costs-feed-directly-into-earnings-and-upkeep",
      "h2": "Service costs feed directly into Earnings and upkeep",
      "body": "Every service cost entered on the timeline flows straight into that machine's **Earnings and upkeep** report alongside breakdown repairs, expendables, finance repayments and fuel burn rate. You can pick any date range and see what each owned or hired-in machine actually earned or lost."
    },
    {
      "id": "trucks-light-vehicles-attachments-and-permissions",
      "h2": "Trucks, light vehicles, attachments and permissions",
      "body": "- **Trucks and light vehicles:** Both have service history and maintenance tabs, tracked by kilometres.\n- **Attachments:** Hammers, posi track mowers, GPS and UTS units have service history, maintenance and calibration records under **Plant > Attachments** (records only; automated due-date reminders are not live yet).\n- **Who can add records:** Both **admins** and **mechanics** can add service history and maintenance records."
    }
  ],
  "faqs": [
    {
      "question": "Does CivDocs track machine service history and maintenance history?",
      "answer": "Yes. Every machine, truck and light vehicle has a Service history tab for planned services on an hour or kilometre timeline (with built-in PDF Field Service Reports) and a Maintenance tab for unscheduled breakdown repairs and expendables. Both flow into Earnings and upkeep."
    },
    {
      "question": "Can I set custom service intervals?",
      "answer": "Yes. CivDocs supports custom service intervals, for example 250, 500, 1,000 hours or any interval you set, and km intervals for trucks and light vehicles. The Service history timeline starts at 0 hrs and shows each planned interval, current hours from prestarts, and a red outline when a service is overdue. Service intervals and email reminders (for example, 100 hours before due) are configured in Plant > Plant Settings."
    },
    {
      "question": "Can I import old service records from a spreadsheet?",
      "answer": "Yes. Older service history can be bulk imported from a CSV file or from the Plant and Equipment Register Excel (.xlsx) file, and you can also upload existing service sheets, PDFs or photos against any service."
    },
    {
      "question": "Can I export a machine's service history?",
      "answer": "Yes. CivDocs can export a machine's full service history as a PDF, which is useful for audits and resale. Individual Field Service Reports created in CivDocs also open as PDFs, and the Plant Pack link sent by SMS or email lets clients view or download the machine's latest service alongside its risk assessment, operator's manual and insurances."
    },
    {
      "question": "Who can log service history records in CivDocs?",
      "answer": "Both admins and mechanics can add service history records, upload external mechanic PDFs or photos, and create Field Service Reports."
    },
    {
      "question": "Do prestart faults become maintenance records?",
      "answer": "Yes. An operator logs a fault on the prestart with a photo and note, the mechanic is alerted, the fault becomes a maintenance record with parts, labour, cost and receipts, and it is closed off when fixed."
    }
  ],
  "cta": {
    "h2": "Start a 14 day free trial",
    "body": "Start a 14 day free trial and keep service history, maintenance and faults on every machine. Or book a call and we will walk you through it."
  },
  "dateModified": "2026-12-30",
  "screenshot": {
    "src": "/images/device/d-service-history.webp",
    "alt": "CivDocs service history timeline for a machine showing planned services by hours and an overdue service",
    "caption": "CivDocs service history timeline for a machine showing planned services by hours and an overdue service",
    "width": 1600,
    "height": 1064,
    "device": "desktop"
  },
  "relatedLinks": [
    {
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Plant maintenance records"
    },
    {
      "href": "/features/plant-and-equipment/service-reminders",
      "title": "Plant service reminders"
    },
    {
      "href": "/features/plant-and-equipment/machine-service-history-app",
      "title": "Machine service history app"
    },
    {
      "href": "/civil-contractors/plant-maintenance-software-australia",
      "title": "Plant maintenance software Australia"
    }
  ]
};
