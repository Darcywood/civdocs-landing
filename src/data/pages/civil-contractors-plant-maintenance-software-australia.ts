import type { ContentPageData } from '@/data/pages/types';

export const civilContractorsPlantMaintenanceSoftwareAustralia: ContentPageData = {
  "slug": "plant-maintenance-software-australia",
  "route": "/civil-contractors/plant-maintenance-software-australia",
  "title": "Plant Maintenance Software Australia for Civil Fleets | CivDocs",
  "description": "Plant maintenance software for Australian civil contractors. Track machine service history, custom service intervals such as 250, 500 or 1,000 hours, mechanic fault alerts, breakdown repairs, expendables and machine profit.",
  "breadcrumb": [
    {
      "name": "CivDocs",
      "href": "/"
    },
    {
      "name": "Civil Contractors",
      "href": "/civil-contractors"
    },
    {
      "name": "Plant maintenance software for Australian civil contractors"
    }
  ],
  "h1": "Plant maintenance software for Australian civil contractors",
  "topAnswer": "**Quick answer:** CivDocs is Australian plant maintenance software that connects daily phone prestarts, mechanic fault alerts, planned service schedules, machine service history, breakdown repairs, expendables and machine profitability in one place. Every machine's hours come straight from the prestart, so services are tracked by actual machine hours or kilometres instead of guesswork in a spreadsheet.",
  "sections": [
    {
      "id": "why-civil-fleets-move-off-spreadsheets-and-standalone-maintenance-apps",
      "h2": "Why civil fleets move off spreadsheets and standalone maintenance apps",
      "body": "Most civil contractors end up with machine records split across three places: paper prestart books in the cab, mechanic invoices in the office, and a spreadsheet someone updates when they have time. Services get missed, faults sit unreported until a hose blows on site, and nobody knows what a machine actually cost to run until the accountant closes the year.\n\nCivDocs keeps the whole maintenance and service history on each machine's page under **Plant > Machines**, **Plant > Trucks**, **Plant > Light Vehicles** and **Plant > Attachments**. Because your crew already uses CivDocs for prestarts, logbooks, timesheets, dockets and invoicing, the hours and faults feed your maintenance records automatically."
    },
    {
      "id": "planned-service-schedules-and-service-history",
      "h2": "Planned service schedules and service history",
      "body": "CivDocs separates **Service history** (planned services on a schedule) from **Maintenance** (unscheduled breakdown repairs and expendables), so routine servicing never gets buried in repair invoices.\n\n- **Timeline by hours or kilometres:** Open any machine to see its service timeline starting from 0 hrs, with custom service intervals, such as 250, 500, 1,000 hour or any custom interval, where the machine sits now (for example, Machine now 310 hrs), and a red outline on any overdue service. Trucks and light vehicles track by kilometres.\n- **Automatic service reminders:** Set your reminder lead time in **Plant > Plant Settings** (for example, 100 hours before a service is due). CivDocs emails your mechanic and everyone else on the reminder list before the machine goes overdue.\n- **Three ways to record a completed service:** Tick the service as done, upload an existing service sheet, PDF or photo with the date, hours and cost, or fill out a full **Field Service Report** right inside CivDocs.\n- **Built-in Field Service Report PDFs:** For workshops and mechanics doing servicing in-house, the CivDocs form captures the field service number, date, technician, service provider, invoice number, asset number, machine hours, service type (250hr, 500hr, annual, repair, inspection or other), work category, parts cost, labour cost, work performed, parts replaced, parts needing to be ordered, and technician signature. CivDocs turns it straight into a PDF attached to that machine's timeline.\n- **Import old records and export history:** Bulk import older service history from a CSV or from the Plant and Equipment Register Excel (.xlsx) file. Export a machine's full service history as a PDF for audits and resale, and share the machine's latest service and documents through the public Plant Pack link by SMS or email.",
      "screenshot": {
        "src": "/images/pages/service-history-create-service-report-screen.webp",
        "alt": "CivDocs Create Service Report form showing the header and job info fields: field service number, date conducted, equipment owner, address, contact name, contact phone, prepared by and service provider",
        "caption": "The Create Service Report form, for businesses that service their own machines.",
        "width": 1440,
        "height": 900
      }
    },
    {
      "id": "breakdown-repairs-and-expendables",
      "h2": "Breakdown repairs and expendables",
      "body": "Unscheduled repairs live on the machine's **Maintenance** tab, separate from planned services.\n\n- **Breakdown repair log:** Record failed components, tyres, electrical work or injector replacements with the description, date, machine hours, service provider, service person, invoice number, parts cost, labour cost, other cost (when an invoice has no parts/labour split), and an attached invoice or receipt.\n- **Expendables tab:** Track fuel, cutting edges, ripper tines, cleaning products and custom categories you add yourself, with date, cost, litres for fuel, description and receipt photo.\n- **Admins and mechanics can log work:** Both office admins and mechanics can add service history and breakdown maintenance records directly against the machine."
    },
    {
      "id": "prestart-faults-straight-to-the-mechanic",
      "h2": "Prestart faults straight to the mechanic",
      "body": "When an operator marks a fault on their 3-step phone prestart:\n\n- **Hour meter check:** CivDocs checks the hours entered against the last prestart and pops up a warning if the hours go backwards or jump way up.\n- **Compulsory photos and notes:** Turn on the toggle in **Plant > Plant Settings** so operators cannot submit a fault without a photo and a note explaining what is wrong.\n- **Instant mechanic alerts:** The mechanic is notified straight away, and the fault stays visible on the main **Dashboard** (under **Services due and open faults**) and on that machine's page until a mechanic or admin marks it fixed.\n\nA prestart fault becomes a maintenance record on the machine's Maintenance tab, where the mechanic or admin records the parts, labour, cost and receipts, and it is closed off when fixed."
    },
    {
      "id": "see-what-each-machine-actually-makes-you",
      "h2": "See what each machine actually makes you",
      "body": "Every planned service cost, breakdown repair and expendable flows straight into that machine's **Earnings and upkeep** report. Pick any date range, add finance repayments if the machine is financed, and set a fuel burn rate (for example, 10 litres an hour) to see exact profit or loss per machine, whether you own it or hired it in.\n\nWhen you sell a machine and archive it under **Plant > Plant Settings > Archived machines**, CivDocs keeps all of its prestarts, earnings and service records, and you can restore it anytime."
    }
  ],
  "faqs": [
    {
      "question": "Does CivDocs track both planned service history and breakdown maintenance history?",
      "answer": "Yes. CivDocs keeps them in two separate tabs on every machine, truck and light vehicle: Service history for planned hour or kilometre services (with a timeline and built-in Field Service Report PDFs), and Maintenance for unscheduled breakdown repairs and expendables such as fuel, cutting edges and ripper tines."
    },
    {
      "question": "Can I set up 250 hour and 500 hour service schedules with automatic reminders?",
      "answer": "Yes. Each machine has a service history timeline starting at 0 hrs with custom service intervals, such as 250, 500, 1,000 hour or any custom interval, current hours shown, and a red outline when overdue. In Plant > Plant Settings, set how many hours before a service is due (for example, 100 hours) to email your mechanic and anyone else on the list."
    },
    {
      "question": "Can I import my existing machine service records into CivDocs?",
      "answer": "Yes. You can bulk import older service history from a CSV file or from the Plant and Equipment Register Excel (.xlsx) workbook, or upload existing service sheets, PDFs and photos against individual services."
    },
    {
      "question": "Does CivDocs handle trucks, utes and attachments as well as heavy plant?",
      "answer": "Yes. Machines track servicing by engine hours, while trucks and light vehicles (utes and company cars) track by kilometres entered on prestarts. Attachments such as hammers, posi track mowers, GPS and UTS units have their own service, maintenance and calibration records."
    },
    {
      "question": "How much does CivDocs plant maintenance software cost?",
      "answer": "CivDocs pricing is custom based on your business size, crew, fleet and the modules you need. You can book a call for a price or start a 14 day free trial with no credit card required."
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
      "href": "/features/plant-and-equipment/service-history",
      "title": "Machine service history software"
    },
    {
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Plant maintenance records (breakdowns and expendables)"
    },
    {
      "href": "/features/plant-and-equipment/service-reminders",
      "title": "Plant service reminders by hours or kilometres"
    },
    {
      "href": "/features/prestarts/fault-reporting",
      "title": "Prestart fault reporting to the mechanic"
    },
    {
      "href": "/best/plant-maintenance-and-service-history-software-australia",
      "title": "Best plant maintenance and service history software in Australia"
    },
    {
      "href": "/pricing",
      "title": "Custom pricing"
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
        "url": "https://www.civdocs.com.au/civil-contractors/plant-maintenance-software-australia",
        "description": "Plant maintenance software for Australian civil contractors covering prestart fault alerts, planned service schedules, field service reports, breakdown repairs, expendables and machine profitability.",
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
            "name": "Civil Contractors",
            "item": "https://www.civdocs.com.au/civil-contractors"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Plant Maintenance Software Australia",
            "item": "https://www.civdocs.com.au/civil-contractors/plant-maintenance-software-australia"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Does CivDocs track both planned service history and breakdown maintenance history?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. CivDocs keeps them in two separate tabs on every machine, truck and light vehicle: Service history for planned hour or kilometre services (with a timeline and built-in Field Service Report PDFs), and Maintenance for unscheduled breakdown repairs and expendables such as fuel, cutting edges and ripper tines."
            }
          },
          {
            "@type": "Question",
            "name": "Can I set up 250 hour and 500 hour service schedules with automatic reminders?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Each machine has a service history timeline starting at 0 hrs with custom service intervals, such as 250, 500, 1,000 hour or any custom interval, current hours shown, and a red outline when overdue. In Plant > Plant Settings, set how many hours before a service is due (for example, 100 hours) to email your mechanic and anyone else on the list."
            }
          },
          {
            "@type": "Question",
            "name": "Can I import my existing machine service records into CivDocs?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. You can bulk import older service history from a CSV file or from the Plant and Equipment Register Excel (.xlsx) workbook, or upload existing service sheets, PDFs and photos against individual services."
            }
          },
          {
            "@type": "Question",
            "name": "Does CivDocs handle trucks, utes and attachments as well as heavy plant?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Machines track servicing by engine hours, while trucks and light vehicles (utes and company cars) track by kilometres entered on prestarts. Attachments such as hammers, posi track mowers, GPS and UTS units have their own service, maintenance and calibration records."
            }
          },
          {
            "@type": "Question",
            "name": "How much does CivDocs plant maintenance software cost?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "CivDocs pricing is custom based on your business size, crew, fleet and the modules you need. You can book a call for a price or start a 14 day free trial with no credit card required."
            }
          }
        ]
      }
    ]
  }
};
