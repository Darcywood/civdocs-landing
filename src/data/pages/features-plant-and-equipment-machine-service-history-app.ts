import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentMachineServiceHistoryApp: ContentPageData = {
  "slug": "machine-service-history-app",
  "route": "/features/plant-and-equipment/machine-service-history-app",
  "title": "Machine Service History App for Plant and Machinery | CivDocs",
  "description": "Machine service history app for Australian civil and plant hire fleets. Capture hours on phone prestarts, log 250, 500, 1,000 hour or any custom service interval, create PDF field service reports and export full service history as a PDF.",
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
      "name": "Machine service history app for civil and plant hire fleets"
    }
  ],
  "h1": "Machine service history app for civil and plant hire fleets",
  "topAnswer": "**Quick answer:** The CivDocs machine service history app keeps every machine's planned services, field service reports, breakdown repairs and prestart hours on your phone and desktop. Operators enter engine hours or kilometres during their daily prestart, mechanics log completed services and create PDF field service reports on site, and owners can export a machine's full service history as a PDF for audits or resale, or share a machine's latest service by SMS or email.",
  "sections": [
    {
      "id": "how-the-machine-service-history-app-works-on-site",
      "h2": "How the machine service history app works on site",
      "body": "A service history app only stays up to date if the crew actually uses it. In CivDocs, nobody has to chase operators for hour meter readings at the end of the month.\n\n1. **Operator logs hours on the prestart:** On their phone, the operator picks the machine, enters the current engine hours (or odometer kilometres for trucks and utes), completes the checklist and signs off. CivDocs checks the hours against the last prestart and warns the operator if the number goes backwards or jumps too far.\n2. **Timeline updates automatically:** Open the machine's **Service history** tab to see its full timeline from 0 hrs, each planned interval (250, 500, 1,000 hour or any custom interval you set), where the machine sits now, and a red outline if a service is overdue.\n3. **Mechanic gets an email before it is due:** In **Plant > Plant Settings**, set your lead time (such as 100 hours before due). CivDocs emails your mechanic and anyone else on the list before the interval is missed.\n4. **Mechanic records the service on the spot:** Both mechanics and admins can add records directly against the machine using a quick tick, an uploaded PDF or photo of an external mechanic's sheet, or a built-in **Field Service Report**."
    },
    {
      "id": "build-field-service-report-pdfs-inside-the-app",
      "h2": "Build field service report PDFs inside the app",
      "body": "If you service machines in your own workshop or send a field mechanic out to site, you do not need paper service books or a separate PDF app. Tap **Create Service Report** on the machine's service timeline and fill in:\n\n- **Job info:** field service number, date conducted, equipment owner, address, contact name and phone, prepared by (technician), service provider and invoice number.\n- **Machine and cost details:** asset number, machine hours at service, service type (250hr, 500hr, annual, repair, inspection or other), work category (maintenance, repair or inspection), item description, parts cost, labour cost and total service cost (leave blank to auto-total parts and labour).\n- **Work and parts:** description of work performed, parts replaced and parts needing to be ordered.\n- **Sign-off:** work completed confirmation, technician name and technician signature.\n\nCivDocs converts the completed form into a field service report PDF that anyone with access can open straight from the timeline.",
      "screenshot": {
        "src": "/images/pages/service-history-create-service-report-screen.webp",
        "alt": "CivDocs Create Service Report form showing the header and job info fields: field service number, date conducted, equipment owner, address, contact name, contact phone, prepared by and service provider",
        "caption": "The Create Service Report form, for businesses that service their own machines.",
        "width": 1440,
        "height": 900
      }
    },
    {
      "id": "keep-breakdown-repairs-and-expendables-alongside-service-history",
      "h2": "Keep breakdown repairs and expendables alongside service history",
      "body": "Every machine also has a **Maintenance** tab with two sections:\n\n- **Maintenance (breakdown repairs):** Log unscheduled repairs such as failed components, tyres, electrical work or injectors, including date, machine hours, provider, invoice number, parts, labour or other cost, and receipt attachment.\n- **Expendables:** Log fuel (with litres), cutting edges, ripper tines, cleaning products or custom categories with receipt photos.\n\nEvery dollar logged across Service history and Maintenance feeds automatically into the machine's **Earnings and upkeep** report, showing true profit per machine."
    },
    {
      "id": "import-past-history-export-records-and-share-plant-packs",
      "h2": "Import past history, export records and share plant packs",
      "body": "- **Bulk import old records:** Bring in historical service records from a CSV or from the Plant and Equipment Register Excel (.xlsx) file, or upload past PDFs and photos one by one.\n- **Export service history as a PDF:** Export a machine's full service history as a PDF, which is useful for audits and resale.\n- **Share by SMS or email:** Tap **Export data** on a machine to send a public CivDocs Plant Pack link showing its risk assessment, operator's manual, insurances and latest service report (which opens as a PDF if created in CivDocs).\n- **Sold machines stay on file:** Archiving a sold machine under **Plant > Plant Settings > Archived machines** keeps all of its prestarts, earnings and service records intact."
    }
  ],
  "faqs": [
    {
      "question": "Can mechanics log services and create reports on their phone?",
      "answer": "Yes. Both mechanics and admins can open a machine in CivDocs, upload a photo or PDF of an existing service sheet, tick a service off, or complete the built-in Field Service Report with technician sign-off, which saves as a PDF on the machine's timeline."
    },
    {
      "question": "How does CivDocs know when a machine is approaching its next service?",
      "answer": "Operators enter engine hours (or kilometres on trucks and utes) on every prestart. CivDocs checks the reading against the last prestart, updates the machine's service timeline, and emails your mechanic and office list when the machine reaches the reminder lead time you set in Plant Settings."
    },
    {
      "question": "Can I share a machine's service history with a principal contractor or client?",
      "answer": "Yes. Using Export data on the machine, you can send a public CivDocs Plant Pack link by SMS or email. It includes the machine's latest service (which can be viewed or downloaded as a PDF), risk assessment, operator's manual and insurances."
    },
    {
      "question": "What happens to a machine's service history if we sell it?",
      "answer": "When you archive a machine in Plant > Plant Settings > Archived machines, CivDocs keeps all of its prestarts, earnings and service records, and you can restore the machine if needed."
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
      "title": "Service history timeline and field service reports"
    },
    {
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Breakdown repairs and expendables"
    },
    {
      "href": "/features/plant-and-equipment/service-reminders",
      "title": "Service reminders by hours or kilometres"
    },
    {
      "href": "/civil-contractors/plant-maintenance-software-australia",
      "title": "Plant maintenance software Australia"
    },
    {
      "href": "/best/plant-maintenance-and-service-history-software-australia",
      "title": "Best plant maintenance and service history software in Australia"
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
        "url": "https://www.civdocs.com.au/features/plant-and-equipment/machine-service-history-app",
        "description": "Machine service history app for Australian civil and plant hire fleets with phone prestart hour tracking, planned service timelines, PDF field service reports and CSV/Excel import.",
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
            "name": "Plant and Equipment",
            "item": "https://www.civdocs.com.au/features/plant-and-equipment"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Machine Service History App",
            "item": "https://www.civdocs.com.au/features/plant-and-equipment/machine-service-history-app"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can mechanics log services and create reports on their phone?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Both mechanics and admins can open a machine in CivDocs, upload a photo or PDF of an existing service sheet, tick a service off, or complete the built-in Field Service Report with technician sign-off, which saves as a PDF on the machine's timeline."
            }
          },
          {
            "@type": "Question",
            "name": "How does CivDocs know when a machine is approaching its next service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Operators enter engine hours (or kilometres on trucks and utes) on every prestart. CivDocs checks the reading against the last prestart, updates the machine's service timeline, and emails your mechanic and office list when the machine reaches the reminder lead time you set in Plant Settings."
            }
          },
          {
            "@type": "Question",
            "name": "Can I share a machine's service history with a principal contractor or client?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Using Export data on the machine, you can send a public CivDocs Plant Pack link by SMS or email. It includes the machine's latest service (which can be viewed or downloaded as a PDF), risk assessment, operator's manual and insurances."
            }
          },
          {
            "@type": "Question",
            "name": "What happens to a machine's service history if we sell it?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When you archive a machine in Plant > Plant Settings > Archived machines, CivDocs keeps all of its prestarts, earnings and service records, and you can restore the machine if needed."
            }
          }
        ]
      }
    ]
  }
};
