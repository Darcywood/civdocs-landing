import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentMaintenance: ContentPageData = {
  "slug": "maintenance",
  "route": "/features/plant-and-equipment/maintenance",
  "title": "Plant Maintenance History: Breakdown Repairs & Expendables | CivDocs",
  "description": "Track plant maintenance history, breakdown repair logs, parts and labour invoices, fuel, cutting edges and ripper tines per machine in CivDocs.",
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
      "name": "Plant maintenance history for breakdown repairs and expendables"
    }
  ],
  "h1": "Plant maintenance history for breakdown repairs and expendables",
  "topAnswer": "**Quick answer:** CivDocs keeps every machine's unscheduled maintenance history in a dedicated **Maintenance** section with two tabs: **Maintenance** for breakdown repairs (with parts, labour, other costs, service provider, invoice number and receipts) and **Expendables** for fuel, cutting edges, ripper tines, cleaning products and custom categories. Every dollar flows straight into **Earnings and upkeep** so you know what each machine costs to keep running.",
  "sections": [
    {
      "id": "maintenance-history-is-kept-separate-from-planned-service-history",
      "h2": "Maintenance history is kept separate from planned service history",
      "body": "Planned services, with custom intervals such as 250, 500, 1,000 hour or any custom interval, live on the machine's [Service history](/features/plant-and-equipment/service-history) timeline. Unscheduled corrective work and operating consumables live on the **Maintenance** tab so you can tell at a glance whether a machine's costs came from routine servicing or recurring breakdowns."
    },
    {
      "id": "what-goes-on-a-breakdown-repair-record",
      "h2": "What goes on a breakdown repair record",
      "body": "Open a machine, go to **Maintenance**, and click **Add record** to log failed components, tyres, electrical work, hydraulics or injector replacements:\n\n- **Description:** plain description of the repair (for example, Injectors replaced).\n- **Date and machine hours:** when the repair happened and the machine's hours at the time.\n- **Service provider and service person:** external workshop (for example, Hartwigs) or your own mechanic (service person is optional).\n- **Invoice number:** match the repair directly to your supplier invoice.\n- **Costs:** **Parts cost**, **Labour cost** and **Other** (all optional; use Other when an invoice total has no parts/labour split).\n- **Invoice or receipt:** attach the supplier invoice or receipt photo.",
      "screenshot": {
        "src": "/images/device/m-prestart-fault.webp",
        "alt": "CivDocs prestart on a phone with a fault flagged, which leads to a breakdown repair record",
        "caption": "CivDocs prestart on a phone with a fault flagged, which leads to a breakdown repair record",
        "width": 940,
        "height": 2000,
        "device": "phone"
      },
    },
    {
      "id": "expendables-fuel-wear-parts-and-consumables",
      "h2": "Expendables: fuel, wear parts and consumables",
      "body": "Open the **Expendables** tab inside **Maintenance** and click **Add expense** to track ongoing wear and operating costs per machine:\n\n- **Built-in categories:** Fuel, Cutting edges, Ripper tines, Cleaning products and Other.\n- **Custom categories:** Add your own categories for the wear parts your fleet goes through.\n- **Details captured:** category, date, cost, litres (optional, for fuel), description (optional) and receipt photo (optional).",
      "screenshot": {
        "src": "/images/device/d-expendables.webp",
        "alt": "CivDocs Add expense form on the Expendables tab with cutting edges selected",
        "caption": "CivDocs Add expense form on the Expendables tab with cutting edges selected",
        "width": 1600,
        "height": 1064,
        "device": "desktop"
      }
    },
    {
      "id": "repair-and-expendable-costs-flow-into-earnings-and-upkeep",
      "h2": "Repair and expendable costs flow into Earnings and upkeep",
      "body": "Every breakdown repair, expendable and planned service cost feeds straight into the machine's **Earnings and upkeep** tab. Pick any timeframe, include finance repayments and a fuel burn rate if needed, and see exact profit or loss per machine, owned or hired in."
    },
    {
      "id": "prestart-faults-become-maintenance-records",
      "h2": "Prestart faults become maintenance records",
      "body": "When an operator reports a fault on a daily [prestart](/features/prestarts/fault-reporting), CivDocs notifies your mechanic straight away and keeps the open fault on the main **Dashboard** and on that machine's page until it is fixed.\n\nAn operator logs a fault on the prestart with a photo and note, the mechanic is alerted, the fault becomes a maintenance record with parts, labour, cost and receipts, and it is closed off when fixed. The record sits under the machine's **Maintenance** tab, and its costs feed into **Earnings and upkeep**."
    },
    {
      "id": "trucks-light-vehicles-and-who-can-add-records",
      "h2": "Trucks, light vehicles and who can add records",
      "body": "Trucks and light vehicles have the same **Maintenance** section as heavy machines. Both **admins** and **mechanics** can add breakdown repairs and expendables."
    }
  ],
  "faqs": [
    {
      "question": "What is the difference between Service history and Maintenance in CivDocs?",
      "answer": "Service history is for planned service schedules (with custom intervals, such as 250, 500, 1,000 hour or any custom interval, on a timeline with built-in PDF Field Service Reports). Maintenance is for unscheduled breakdown repairs and expendables like fuel, cutting edges and ripper tines."
    },
    {
      "question": "Can I attach workshop invoices and receipts to a breakdown repair?",
      "answer": "Yes. Each breakdown repair record has fields for service provider, invoice number, parts cost, labour cost, other cost and an invoice or receipt upload. Expendables also support receipt photos."
    },
    {
      "question": "Do breakdown repair and expendable costs update machine profitability?",
      "answer": "Yes. Every planned service, breakdown repair and expendable cost feeds automatically into that machine's Earnings and upkeep report alongside its logged revenue, finance repayments and fuel burn rate."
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
    "src": "/images/device/d-maintenance.webp",
    "alt": "CivDocs Maintenance tab showing breakdown repair records for a machine",
    "caption": "CivDocs Maintenance tab showing breakdown repair records for a machine",
    "width": 1600,
    "height": 1064,
    "device": "desktop"
  },
  "relatedLinks": [
    {
      "href": "/features/plant-and-equipment/service-history",
      "title": "Machine service history"
    },
    {
      "href": "/features/prestarts/fault-reporting",
      "title": "Prestart fault reporting"
    },
    {
      "href": "/civil-contractors/plant-maintenance-software-australia",
      "title": "Plant maintenance software Australia"
    }
  ]
};
