import type { ContentPageData } from '@/data/pages/types';

export const industriesEarthmovingEquipmentMaintenanceSoftware: ContentPageData = {
  "slug": "equipment-maintenance-software",
  "route": "/industries/earthmoving/equipment-maintenance-software",
  "title": "Earthmoving Equipment Maintenance Software Australia | CivDocs",
  "description": "Earthmoving equipment maintenance software for Australian fleets. Track custom service intervals such as 250, 500 or 1,000 hours, field service reports, cutting edges, ripper tines, hammer servicing and machine profit.",
  "breadcrumb": [
    {
      "name": "CivDocs",
      "href": "/"
    },
    {
      "name": "Industries"
    },
    {
      "name": "Earthmoving",
      "href": "/industries/earthmoving"
    },
    {
      "name": "Earthmoving equipment maintenance software for Australian fleets"
    }
  ],
  "h1": "Earthmoving equipment maintenance software for Australian fleets",
  "topAnswer": "**Quick answer:** CivDocs is earthmoving equipment maintenance software built for Australian fleets running excavators, dozers, loaders, rollers, graders, posi tracks, tippers and attachments. Daily prestarts feed engine hours straight into each machine's service timeline, with custom intervals such as 250, 500, 1,000 hours or any interval you set, faults alert your mechanic immediately, breakdown repairs and wear parts (cutting edges, ripper tines, fuel) are logged on the machine, and every upkeep dollar flows into **Earnings and upkeep** so you see true machine profit.",
  "sections": [
    {
      "id": "built-around-how-earthmoving-gear-actually-runs",
      "h2": "Built around how earthmoving gear actually runs",
      "body": "Earthmoving fleets do not just have machines to service. You have heavy plant running on engine hours, tipper trucks and site utes running on kilometres, hydraulic hammers and posi track mowers needing servicing, GPS and UTS gear needing calibration records, and constant wear parts like cutting edges and ripper tines eating into your margin.\n\nGeneric workshop CMMS tools track parts and tickets, but they have no idea what the machine billed on site this month. CivDocs puts your earthmoving maintenance and service history right beside your dockets, hours and revenue."
    },
    {
      "id": "everything-tracked-per-machine-truck-and-attachment",
      "h2": "Everything tracked per machine, truck and attachment",
      "body": "| Asset type | How CivDocs tracks maintenance and service history |\n|---|---|\n| **Heavy earthmoving plant** (excavators, dozers, loaders, graders, rollers, skid steers) | Service history timeline from 0 hrs with custom intervals (e.g. 250, 500, 1,000 hour or any custom interval), red overdue outline, email reminders (e.g. 100 hrs before due), built-in Field Service Report PDFs, breakdown repair log, Expendables tab, prestart hour validation and mechanic fault alerts. |\n| **Tipper trucks and trailers** | Same service history and maintenance records as machines, with the service timeline tracked by kilometres, plus cubic-metre capacity for truck load tracking. |\n| **Site utes and light vehicles** | Odometer entered on prestarts, kilometre service reminders to admin and mechanic, mechanic fault alerts, and optional recurring weekly prestarts that block timesheets until done. |\n| **Attachments and machine control** (hammers, mowers, GPS, UTS) | Dedicated service history, maintenance and GPS calibration records per attachment under **Plant > Attachments** (records only; due-date reminders are not live yet). |\n| **Site equipment** (DPUs, back plates, small gear) | Yard check-in and check-out audit history plus a full **Test and tag** register with CSV export and re-import. |"
    },
    {
      "id": "track-wear-parts-fuel-and-breakdown-repairs-properly",
      "h2": "Track wear parts, fuel and breakdown repairs properly",
      "body": "Under each machine's **Maintenance** tab, CivDocs splits unscheduled upkeep into two clean lists:\n\n- **Maintenance (breakdown repairs):** Log injector replacements, hydraulic repairs, tyres or electrical faults with the date, machine hours, service provider (for example, Hartwigs or your own workshop), invoice number, parts cost, labour cost, other cost and attached invoice or receipt.\n- **Expendables:** Log **Fuel** (including litres), **Cutting edges**, **Ripper tines**, **Cleaning products**, **Other**, or any custom expense category you create, with receipt photos.\n\nEvery planned service, breakdown repair and expendable flows straight into **Earnings and upkeep**. Add finance repayments and a fuel burn rate (such as 10 litres an hour) to see exactly which earthmoving machines are making money and which ones are costing you.",
      "screenshot": {
        "src": "/images/pages/maintenance-breakdown-repairs.webp",
        "alt": "CivDocs Maintenance screen for a machine with Maintenance and Expendables tabs and an Add record button, beside the Add maintenance record form with description, date, machine hours, service provider, service person, invoice number, parts, labour and other costs, and an invoice or receipt attachment",
        "caption": "Breakdown repairs for a machine, and the Add maintenance record form.",
        "width": 1440,
        "height": 900
      }
    },
    {
      "id": "bulk-import-old-service-registers-and-share-machine-packs",
      "h2": "Bulk import old service registers and share machine packs",
      "body": "- **Import existing records:** Bulk import older service history from a CSV or from the Plant and Equipment Register Excel (.xlsx) workbook, and bulk upload your fleet from a CSV template.\n- **Export history and share plant packs:** Export a machine's full service history as a PDF for audits and resale, open individual Field Service Reports as PDFs, and send a public Plant Pack link by SMS or email with the machine's risk assessment, operator's manual, insurances and latest service."
    }
  ],
  "faqs": [
    {
      "question": "Can CivDocs track cutting edges, ripper tines and fuel against each earthmoving machine?",
      "answer": "Yes. Each machine's Maintenance section has an Expendables tab with built-in categories for Fuel (with litres), Cutting edges, Ripper tines, Cleaning products and Other, plus custom categories you can add yourself. Every cost flows into that machine's Earnings and upkeep report."
    },
    {
      "question": "Does CivDocs track attachment servicing and GPS calibration records?",
      "answer": "Yes. Under Plant > Attachments, you can log service history, maintenance and calibration records for attachments such as hydraulic hammers, posi track mowers, GPS and UTS units. Attachment records do not currently have automated due-date reminders."
    },
    {
      "question": "How do we stop operators entering the wrong engine hours on prestarts?",
      "answer": "CivDocs automatically checks the machine hours entered on each prestart against the last recorded prestart. If the hours go backwards or jump way up, a pop-up asks the operator to confirm before overwriting."
    },
    {
      "question": "Can our own mechanic create field service reports in CivDocs?",
      "answer": "Yes. Mechanics and admins can fill out the built-in Field Service Report form on the machine's Service history timeline, including work performed, parts replaced, parts needing to be ordered, parts and labour costs, and technician signature. CivDocs turns it into a PDF saved on the timeline."
    }
  ],
  "cta": {
    "h2": "Start a 14 day free trial",
    "body": "Start a 14 day free trial and keep service history, maintenance and faults on every machine. Or book a call and we will walk you through it."
  },
  "dateModified": "2026-12-30",
  "screenshot": {
    "src": "/images/pages/service-history-timeline-and-options.webp",
    "alt": "CivDocs service history timeline for a machine, showing 0 hrs, an overdue 250 hr service outlined in red, the machine now at 310 hrs and the 500 hr service, beside the Add Service Record choice of Upload File / Photo or Create Service Report",
    "caption": "The service history timeline, and the ways to record a service: upload a file or photo, or create a service report in CivDocs.",
    "width": 1440,
    "height": 900
  },
  "relatedLinks": [
    {
      "href": "/civil-contractors/plant-maintenance-software-australia",
      "title": "Plant maintenance software Australia"
    },
    {
      "href": "/features/plant-and-equipment/service-history",
      "title": "Machine service history software"
    },
    {
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Plant maintenance records"
    },
    {
      "href": "/industries/earthmoving/machine-hours",
      "title": "Earthmoving machine hours tracking"
    },
    {
      "href": "/features/plant-and-equipment/machine-profitability",
      "title": "Machine profitability (Earnings and upkeep)"
    }
  ],
  "jsonLd": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "CivDocs",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "Web, iOS, Android",
        "url": "https://www.civdocs.com.au/industries/earthmoving/equipment-maintenance-software",
        "description": "Earthmoving equipment maintenance software for Australian fleets covering custom service intervals such as 250, 500 or 1,000 hours, field service report PDFs, breakdown repairs, cutting edges, ripper tines and machine profit.",
        "areaServed": "AU"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.civdocs.com.au"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Earthmoving",
            "item": "https://www.civdocs.com.au/industries/earthmoving"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Earthmoving Equipment Maintenance Software",
            "item": "https://www.civdocs.com.au/industries/earthmoving/equipment-maintenance-software"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can CivDocs track cutting edges, ripper tines and fuel against each earthmoving machine?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Each machine's Maintenance section has an Expendables tab with built-in categories for Fuel (with litres), Cutting edges, Ripper tines, Cleaning products and Other, plus custom categories you can add yourself. Every cost flows into that machine's Earnings and upkeep report."
            }
          },
          {
            "@type": "Question",
            "name": "Does CivDocs track attachment servicing and GPS calibration records?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Under Plant > Attachments, you can log service history, maintenance and calibration records for attachments such as hydraulic hammers, posi track mowers, GPS and UTS units. Attachment records do not currently have automated due-date reminders."
            }
          },
          {
            "@type": "Question",
            "name": "How do we stop operators entering the wrong engine hours on prestarts?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "CivDocs automatically checks the machine hours entered on each prestart against the last recorded prestart. If the hours go backwards or jump way up, a pop-up asks the operator to confirm before overwriting."
            }
          },
          {
            "@type": "Question",
            "name": "Can our own mechanic create field service reports in CivDocs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Mechanics and admins can fill out the built-in Field Service Report form on the machine's Service history timeline, including work performed, parts replaced, parts needing to be ordered, parts and labour costs, and technician signature. CivDocs turns it into a PDF saved on the timeline."
            }
          }
        ]
      }
    ]
  }
};
