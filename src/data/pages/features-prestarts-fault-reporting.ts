import type { ContentPageData } from '@/data/pages/types';

export const featuresPrestartsFaultReporting: ContentPageData = {
  "slug": "fault-reporting",
  "route": "/features/prestarts/fault-reporting",
  "title": "Plant Fault Reporting & Prestart Defect App | CivDocs",
  "description": "Plant fault reporting that sends prestart defects straight to your mechanic with compulsory photos and notes, open-fault dashboard tracking and repair logs.",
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
      "name": "Plant fault reporting that gets prestart defects to the mechanic straight away"
    }
  ],
  "h1": "Plant fault reporting that gets prestart defects to the mechanic straight away",
  "topAnswer": "**Quick answer:** When an operator marks a fault on a CivDocs phone prestart, your mechanic is notified straight away with the machine, checklist item, photo and note. Open faults stay visible in **Services due and open faults** on the main dashboard and on that machine's page until a mechanic or admin marks them fixed.",
  "sections": [
    {
      "id": "how-a-fault-is-reported-on-a-3-step-prestart",
      "h2": "How a fault is reported on a 3-step prestart",
      "body": "1. **Step 1 (Details):** Operator and company name auto-fill. Operator picks the machine and job and enters engine hours (or kilometres on trucks and utes). CivDocs checks the reading against the last prestart and pops up a warning if it goes backwards or jumps unexpectedly.\n2. **Step 2 (Checklist):** About 19 checklist items (customisable across ~20 machine types) are marked **OK**, **N/A** or **Fault**, with photos and notes.\n3. **Step 3 (Sign off):** Name and saved signature auto-fill. Once submitted, the prestart opens as a PDF and saves in the Logbook, Forms and on the machine's page.",
      "screenshot": {
        "src": "/images/device/d-dashboard-fleet.webp",
        "alt": "CivDocs dashboard fleet section showing active faults and services due",
        "caption": "CivDocs dashboard fleet section showing active faults and services due",
        "width": 1600,
        "height": 1064,
        "device": "desktop"
      },
    },
    {
      "id": "make-fault-photos-and-notes-compulsory",
      "h2": "Make fault photos and notes compulsory",
      "body": "Turn on the toggle in **Plant > Plant Settings** so an operator cannot submit a fault without attaching a photo of the defect and a written note. Your mechanic sees exactly what failed before driving out to site. You can also turn on a separate toggle requiring machine photos on every prestart."
    },
    {
      "id": "open-fault-tracking-from-report-to-repair",
      "h2": "Open-fault tracking from report to repair",
      "body": "- **Instant mechanic notification:** As soon as a fault is submitted, the mechanic is alerted immediately.\n- **Dashboard visibility:** Open faults appear in **Services due and open faults** on the main **Dashboard** and on the machine's own page, and you can act on them straight from the dashboard.\n- **Mechanic or admin sign-off:** Once fixed, the mechanic or an admin marks the fault as fixed, clearing it from the dashboard and machine view.\n- **Fault becomes a maintenance record:** The prestart fault becomes a maintenance record on the machine's [Maintenance](/features/plant-and-equipment/maintenance) tab, where the mechanic or admin records the parts, labour, cost and receipts, and it is closed off when fixed. Those costs feed straight into **Earnings and upkeep**.",
      "screenshot": {
        "src": "/images/device/m-faults-machine.webp",
        "alt": "CivDocs machine faults on a phone showing an open fault on GRD-019 waiting for the mechanic",
        "caption": "CivDocs machine faults on a phone showing an open fault on GRD-019 waiting for the mechanic",
        "width": 940,
        "height": 2000,
        "device": "phone"
      }
    },
    {
      "id": "light-vehicles-and-company-utes",
      "h2": "Light vehicles and company utes",
      "body": "Light vehicle prestarts use the exact same fault reporting and mechanic alert flow. You can also set a recurring weekly ute prestart under **Forms** that blocks timesheet logging until completed."
    }
  ],
  "faqs": [
    {
      "question": "Can we require operators to attach a photo when they mark a fault?",
      "answer": "Yes. Turn on the compulsory fault photo and note toggle in Plant > Plant Settings so faults cannot be submitted without both a photo and a note."
    },
    {
      "question": "Who clears an open prestart fault once it is fixed?",
      "answer": "A mechanic or an admin marks the fault as fixed, which clears it from the main Dashboard and that machine's page."
    },
    {
      "question": "Where do we log the parts and labour cost for fixing a fault?",
      "answer": "An operator logs a fault on the prestart with a photo and note, the mechanic is alerted, the fault becomes a maintenance record with parts, labour, cost and receipts, and it is closed off when fixed. All maintenance costs flow into Earnings and upkeep."
    }
  ],
  "cta": {
    "h2": "Start a 14 day free trial",
    "body": "Start a 14 day free trial and keep service history, maintenance and faults on every machine. Or book a call and we will walk you through it."
  },
  "dateModified": "2026-12-30",
  "screenshot": {
    "src": "/images/device/m-prestart-fault.webp",
    "alt": "CivDocs prestart on a phone with tyre pressure marked Fault and a photo and note added",
    "caption": "CivDocs prestart on a phone with tyre pressure marked Fault and a photo and note added",
    "width": 940,
    "height": 2000,
    "device": "phone"
  },
  "relatedLinks": [
    {
      "href": "/features/prestarts/prestart-defect-management",
      "title": "Prestart defect management"
    },
    {
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Plant maintenance records"
    }
  ]
};
