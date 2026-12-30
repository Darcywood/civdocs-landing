import type { ContentPageData } from '@/data/pages/types';

export const featuresPrestartsPrestartDefectManagement: ContentPageData = {
  "slug": "prestart-defect-management",
  "route": "/features/prestarts/prestart-defect-management",
  "title": "Prestart Defect Management Software for Civil Fleets | CivDocs",
  "description": "Prestart defect management software for Australian civil plant, trucks and utes. Compulsory fault photos and notes, instant mechanic alerts, open-fault dashboards and repair tracking.",
  "breadcrumb": [
    {
      "name": "CivDocs",
      "href": "/"
    },
    {
      "name": "Features"
    },
    {
      "name": "Prestarts",
      "href": "/features/prestarts"
    },
    {
      "name": "Prestart defect management software for civil plant and fleets"
    }
  ],
  "h1": "Prestart defect management software for civil plant and fleets",
  "topAnswer": "**Quick answer:** CivDocs handles prestart defect management from the moment an operator spots a fault in the cab until a mechanic or admin clears it. Operators mark faults on a 3-step phone prestart with compulsory photos and notes, CivDocs notifies your mechanic straight away, the fault becomes a maintenance record with parts, labour, cost and receipts, and it is closed off when fixed.",
  "sections": [
    {
      "id": "stop-defects-sitting-in-paper-prestart-books",
      "h2": "Stop defects sitting in paper prestart books",
      "body": "Paper prestart books fail at the exact point that matters: getting a fault from the operator to the mechanic before a small leak becomes a blown engine or a site shutdown. Even when an operator calls it in, a verbal note with no photo leaves the mechanic guessing which hose, fitting or part to bring to site.\n\nCivDocs turns every daily prestart into a clear defect trail for heavy plant, trucks and light vehicles."
    },
    {
      "id": "how-prestart-defect-management-works-in-civdocs",
      "h2": "How prestart defect management works in CivDocs",
      "body": "### 1. Operator logs the defect on a 3-step phone prestart\n- Operator name and company name auto-fill. The operator picks the machine and job, and enters current engine hours (or odometer kilometres for trucks and light vehicles).\n- CivDocs validates the hours against the last prestart and warns the operator if the number goes backwards or jumps unexpectedly.\n- Operators work through about 19 checklist items (customisable across about 20 machine types such as excavators, graders, loaders, dozers and rollers) and mark each item **OK**, **N/A** or **Fault**.\n- Turn on the compulsory fault toggle in **Plant > Plant Settings** so operators must attach a photo of the defect and a written note before they can submit the prestart.\n\n### 2. Mechanic gets notified straight away\n- As soon as a fault is submitted, CivDocs alerts the mechanic immediately so they can see the machine, the checklist item, the photo and the operator's note before heading out.\n- The submitted prestart opens as a PDF and saves automatically in the **Logbook**, in **Forms**, and on that machine's page.\n\n### 3. Open defects stay visible on the dashboard until fixed\n- Every open fault appears in **Services due and open faults** on the main **Dashboard** and on that specific machine's page.\n- You can act on open faults directly from the dashboard.\n- Only a mechanic or admin marks the fault as fixed, which clears it from the dashboard and every machine view.\n\n### 4. Enforce weekly ute and light vehicle prestarts\n- Light vehicles and company utes use the same prestart and mechanic fault alert workflow.\n- If drivers skip weekly ute checks, set up a recurring prestart form under **Forms** that blocks logging the start of their timesheet, the end of their timesheet, or logging hours at all until the prestart is completed.\n\n### 5. The fault becomes a maintenance record\n- A prestart fault turns into a maintenance record on the machine's **Maintenance** tab, where an admin or mechanic records the description, date, machine hours, service provider, invoice number, parts, labour or other costs, and receipt photo.\n- When the fault is fixed, the maintenance record is closed off, and all maintenance costs feed straight into that machine's **Earnings and upkeep** profit report.",
      "screenshot": {
        "src": "/images/pages/features-dashboard-lower.webp",
        "alt": "CivDocs dashboard showing services due for GRD-019 and Ute-01 TC, with Manage Fleet and overdue flags",
        "caption": "Services due and overdue machines stay on the dashboard until they are dealt with.",
        "width": 1440,
        "height": 804
      }
    }
  ],
  "faqs": [
    {
      "question": "Can we force operators to attach a photo and note when reporting a defect?",
      "answer": "Yes. In Plant > Plant Settings, turn on the toggle requiring a photo and note on every fault before the prestart can be submitted. You can also turn on a separate toggle requiring machine photos on every prestart."
    },
    {
      "question": "Who gets notified when a prestart defect is reported?",
      "answer": "The mechanic is notified straight away when a fault is marked on a machine or light vehicle prestart, and the open fault shows on both the main Dashboard and that machine's page until a mechanic or admin marks it fixed."
    },
    {
      "question": "Can we customise prestart defect checklists for different machine types?",
      "answer": "Yes. CivDocs includes about 19 standard checklist items and supports custom prestart forms across about 20 machine types, including excavators, graders, rollers, loaders and dozers, plus trucks and light vehicles."
    },
    {
      "question": "Do prestart faults become maintenance records?",
      "answer": "Yes. An operator logs a fault on the prestart with a photo and note, the mechanic is alerted, the fault becomes a maintenance record with parts, labour, cost and receipts, and it is closed off when fixed."
    },
    {
      "question": "Can I export a machine's service history?",
      "answer": "Yes. CivDocs can export a machine's full service history as a PDF, which is useful for audits and resale."
    },
    {
      "question": "Can I set custom service intervals?",
      "answer": "Yes. CivDocs supports custom service intervals, for example 250, 500, 1,000 hours or any interval you set, and km intervals for trucks and light vehicles."
    }
  ],
  "cta": {
    "h2": "Start a 14 day free trial",
    "body": "Start a 14 day free trial and keep service history, maintenance and faults on every machine. Or book a call and we will walk you through it."
  },
  "dateModified": "2026-12-30",
  "screenshot": {
    "src": "/images/pages/wave2-faults.webp",
    "alt": "CivDocs prestart checklist with Tyre pressure marked Fault and the other items marked OK",
    "caption": "A completed prestart with Tyre pressure marked Fault.",
    "width": 1440,
    "height": 804
  },
  "relatedLinks": [
    {
      "href": "/features/prestarts",
      "title": "Digital prestart app for plant and machinery"
    },
    {
      "href": "/features/prestarts/fault-reporting",
      "title": "Plant fault reporting to the mechanic"
    },
    {
      "href": "/features/prestarts/machine-hours-check",
      "title": "Machine hours check on prestarts"
    },
    {
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Plant maintenance records (breakdowns and expendables)"
    },
    {
      "href": "/features/plant-and-equipment/service-history",
      "title": "Machine service history software"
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
        "url": "https://www.civdocs.com.au/features/prestarts/prestart-defect-management",
        "description": "Prestart defect management software for Australian civil fleets with compulsory fault photos and notes, instant mechanic notifications, open-fault dashboards and repair cost tracking.",
        "areaServed": "AU"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can we force operators to attach a photo and note when reporting a defect?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. In Plant > Plant Settings, turn on the toggle requiring a photo and note on every fault before the prestart can be submitted. You can also turn on a separate toggle requiring machine photos on every prestart."
            }
          },
          {
            "@type": "Question",
            "name": "Who gets notified when a prestart defect is reported?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The mechanic is notified straight away when a fault is marked on a machine or light vehicle prestart, and the open fault shows on both the main Dashboard and that machine's page until a mechanic or admin marks it fixed."
            }
          },
          {
            "@type": "Question",
            "name": "Can we customise prestart defect checklists for different machine types?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. CivDocs includes about 19 standard checklist items and supports custom prestart forms across about 20 machine types, including excavators, graders, rollers, loaders and dozers, plus trucks and light vehicles."
            }
          },
          {
            "@type": "Question",
            "name": "Do prestart faults become maintenance records?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. An operator logs a fault on the prestart with a photo and note, the mechanic is alerted, the fault becomes a maintenance record with parts, labour, cost and receipts, and it is closed off when fixed."
            }
          },
          {
            "@type": "Question",
            "name": "Can I export a machine's service history?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. CivDocs can export a machine's full service history as a PDF, which is useful for audits and resale."
            }
          },
          {
            "@type": "Question",
            "name": "Can I set custom service intervals?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. CivDocs supports custom service intervals, for example 250, 500, 1,000 hours or any interval you set, and km intervals for trucks and light vehicles."
            }
          }
        ]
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
            "name": "Prestarts",
            "item": "https://www.civdocs.com.au/features/prestarts"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Prestart Defect Management",
            "item": "https://www.civdocs.com.au/features/prestarts/prestart-defect-management"
          }
        ]
      }
    ]
  }
};
