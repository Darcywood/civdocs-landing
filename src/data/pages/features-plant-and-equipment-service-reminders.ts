import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentServiceReminders: ContentPageData = {
  "slug": "service-reminders",
  "route": "/features/plant-and-equipment/service-reminders",
  "title": "Plant Service Schedule & Reminder Software (Hours & Km) | CivDocs",
  "description": "Automated plant service schedules and reminders by engine hours or kilometres. Email alerts to your mechanic before 250, 500, 1,000 hour or any custom interval services go overdue.",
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
      "name": "Plant service schedules and reminders by machine hours or kilometres"
    }
  ],
  "h1": "Plant service schedules and reminders by machine hours or kilometres",
  "topAnswer": "**Quick answer:** CivDocs automates your plant service schedule using the engine hours and kilometres operators enter on daily prestarts. Set your reminder lead time in **Plant > Plant Settings** (for example, 100 hours before due), and CivDocs emails your mechanic and office team before a service is missed, while flagging overdue services on the main dashboard and with a red outline on the machine's timeline.",
  "sections": [
    {
      "id": "stop-missing-services-because-nobody-tracked-the-hours",
      "h2": "Stop missing services because nobody tracked the hours",
      "body": "When hours sit in paper prestart books, a machine can blow 150 hours past its 250 hr, 500 hr or 1,000 hr service before anyone notices. In CivDocs, every daily prestart updates the machine's hours and checks the reading against the last prestart (warning the operator if the number goes backwards or jumps too far).",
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
      "id": "machine-service-schedules-and-email-reminders",
      "h2": "Machine service schedules and email reminders",
      "body": "1. Go to **Plant > Plant Settings > Service reminders**.\n2. Set how many hours before a service is due to send the reminder (for example, **100 hours** before due).\n3. Add your mechanic's email and as many other email addresses as you need.\n\nService intervals are custom, for example 250, 500, 1,000 hours or any interval you set, and trucks and light vehicles use km intervals.\n\nBefore the machine hits its scheduled interval on the [Service history](/features/plant-and-equipment/service-history) timeline, everyone on the email list gets a reminder so you can book parts and workshop time early."
    },
    {
      "id": "truck-and-light-vehicle-service-schedules-by-kilometres",
      "h2": "Truck and light vehicle service schedules by kilometres",
      "body": "Tipper trucks, company cars and site utes track servicing by **kilometres**, not engine hours. Drivers enter the odometer reading on their prestart, and the admin and mechanic receive the service reminder before the vehicle goes overdue. If drivers skip weekly ute prestarts, you can set a recurring form under **Forms** that blocks timesheet logging until the prestart is submitted."
    },
    {
      "id": "overdue-services-on-the-dashboard-and-machine-timeline",
      "h2": "Overdue services on the dashboard and machine timeline",
      "body": "- **Main Dashboard:** The **Services due and open faults** section lists every machine overdue for a service by hours or kilometres alongside open prestart faults, so you can act straight from the dashboard.\n- **Machine Service history timeline:** Any overdue planned service is highlighted with a **red outline** next to the machine's current hours.",
      "screenshot": {
        "src": "/images/device/d-machine-profile.webp",
        "alt": "CivDocs machine page for GRD-019 showing next service due and a service overdue alert",
        "caption": "CivDocs machine page for GRD-019 showing next service due and a service overdue alert",
        "width": 1600,
        "height": 1064,
        "device": "desktop"
      }
    },
    {
      "id": "what-gets-automated-reminders-vs-records-only",
      "h2": "What gets automated reminders vs records only",
      "body": "- **Automated reminders:** Heavy plant (by engine hours), trucks (by kilometres) and light vehicles (by kilometres).\n- **Records only:** Attachments (such as hydraulic hammers, posi track mowers, GPS and UTS gear) have service, maintenance and calibration records under **Plant > Attachments**, without automated due-date reminders yet."
    },
    {
      "id": "sold-and-archived-machines-keep-their-full-history",
      "h2": "Sold and archived machines keep their full history",
      "body": "When you sell a machine and archive it under **Plant > Plant Settings > Archived machines**, all of its prestarts, earnings and service records remain stored and can be restored anytime."
    }
  ],
  "faqs": [
    {
      "question": "How does CivDocs know when a machine is due for a service?",
      "answer": "Operators enter current engine hours (or odometer kilometres for trucks and utes) on every prestart. CivDocs checks the reading against the last prestart, tracks it against the machine's planned service schedule, and emails your reminder list at the lead time you set in Plant Settings (for example, 100 hours before due)."
    },
    {
      "question": "Can multiple people receive service reminder emails?",
      "answer": "Yes. In Plant > Plant Settings, you can add your mechanic's email and as many other office or supervisor email addresses as you need."
    },
    {
      "question": "Does CivDocs send kilometre service reminders for trucks and utes?",
      "answer": "Yes. Trucks and light vehicles use custom kilometre service intervals fed from the odometer readings entered on prestarts."
    }
  ],
  "cta": {
    "h2": "Start a 14 day free trial",
    "body": "Start a 14 day free trial and keep service history, maintenance and faults on every machine. Or book a call and we will walk you through it."
  },
  "dateModified": "2026-12-30",
  "screenshot": {
    "src": "/images/device/d-service-reminder-settings.webp",
    "alt": "CivDocs service reminder settings with how far ahead to warn before a service is due",
    "caption": "CivDocs service reminder settings with how far ahead to warn before a service is due",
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
      "href": "/features/plant-and-equipment/maintenance",
      "title": "Plant maintenance records"
    }
  ]
};
