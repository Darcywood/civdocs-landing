import type { FreeToolPage } from './types';

const FILES = '/free-tools/templates/files';
const PREVIEWS = '/free-tools/templates/previews';

function preview(file: string, alt: string) {
  return {
    heading: 'Preview',
    src: PREVIEWS + '/' + file + '-1.png',
    fullHref: FILES + '/' + file + '.pdf',
    alt,
    width: 909,
    height: 1287,
    caption: 'Preview of the blank PDF. Open the PDF to see it full size.',
  };
}

function downloads(file: string) {
  return [
    { format: 'PDF' as const, href: FILES + '/' + file + '.pdf' },
    { format: 'Excel' as const, href: FILES + '/' + file + '.xlsx' },
  ];
}

export const truckLoadTallyTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/truck-load-tally-sheet',
    title: 'Free Truck Load Tally Sheet Template (PDF and Excel) | CivDocs',
    description: 'Free truck load tally sheet template. Record each load by time, truck rego, material, tonnes or m3 and docket number, with daily totals. Download PDF or Excel.',
    breadcrumbName: 'Truck load tally sheet',
    h1: 'Free truck load tally sheet template',
    intro: [
      'This free truck load tally sheet is a one page form for counting truck loads on one site for one day. Each load gets a line with the time, truck rego or number, driver, material, where it came from, where it was tipped, tonnes or cubic metres, and the docket number. Daily totals show the loads, tonnes and cubic metres for the day and for up to three materials.',
      'Download the PDF to print, or the Excel file, which counts the loads and adds up tonnes and cubic metres, including totals by material.',
    ],
    downloads: downloads("civdocs-truck-load-tally-sheet-template"),
  preview: preview("civdocs-truck-load-tally-sheet-template", "Blank truck load tally sheet template with 22 load lines, daily totals by material, notes and sign-off"),
  included: {
      heading: "What's on the tally sheet",
      items: [
        'Date, job or site, job number, client, who recorded the loads, and day or night shift',
        '22 load lines, each with load number, time, truck rego or number, driver, material, from, to (tip site), tonnes, m3 and docket number',
        'Daily totals for loads, tonnes and m3, for the day and for up to three materials',
        'Notes',
        'Sign-off for the person who recorded the loads and the supervisor',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, site, client and who is recording the loads, such as the truck captain or supervisor.',
        'Write one line for each load as it leaves or arrives, with the truck rego, material, and tonnes or cubic metres.',
        'Add the docket number if the load has a docket.',
        'At the end of the day, total the loads, tonnes and cubic metres, and split them by material if needed.',
        'Sign it, have the supervisor sign, and keep it with the job records.',
      ],
    },
    feature: {
      heading: 'Truck load tracking in CivDocs',
      text: "In CivDocs, trucks are added by number plate and the materials being carted are set for the day. Each load is a tap on Add load, recording tonnes or cubic metres with a time stamp, and the docket can be attached as a photo. At the end of the day the loads can be exported as a PDF or CSV, with each truck's number plate and its total underneath.",
      href: '/features/truck-tracking',
      linkText: 'See how CivDocs truck tracking works',
      extraLinks: [
        {
          href: '/industries/quarries/quarry-dockets',
          text: 'Quarry dockets',
        },
      ],
    },
    caseStudy: {
      heading: 'How Jovex Group tracks truck loads',
      text: 'Jovex Group is a plant hire business that had no system before CivDocs. Nikola uses CivDocs for truck load tracking, prestarts, logbooks, invoicing, and materials and charges.',
      href: '/case-studies/jovex-group',
      linkText: 'Read the Jovex Group case study',
    },
    faqs: [
      {
        question: 'Is the truck load tally sheet free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What is a truck load tally sheet?',
        answer: "A truck load tally sheet is a record of every truck load on a site for a day, usually kept by the truck captain or supervisor. It shows which truck carried each load, what material, how much, and when, so the day's totals can be checked.",
      },
      {
        question: 'Should loads be recorded in tonnes or cubic metres?',
        answer: 'Use whichever the job is measured in. The sheet has a column for each, so you can record tonnes, cubic metres, or both.',
      },
      {
        question: 'Does the Excel version add up the loads?',
        answer: 'Yes. It counts the loads and adds up tonnes and cubic metres for the day. Type a material name in the totals section to get the loads, tonnes and cubic metres for that material.',
      },
    ],
    related: [
      {
        href: '/free-tools/calculators/truck-loads',
        title: 'Truck loads calculator',
        text: 'Work out how many truck loads a volume of material needs.',
      },
      {
        href: '/free-tools/templates/daily-site-diary',
        title: 'Daily site diary template',
        text: 'Includes a truck loads section for one job, one day.',
      },
      {
        href: '/blog/truck-load-tracking-by-number-plate',
        title: 'Truck load tracking by number plate',
        text: 'How loads are counted by number plate.',
      },
    ],
    cta: {
      heading: 'Stop counting loads in a book',
      text: 'CivDocs records each load by number plate with a time stamp, and exports the day as a PDF or CSV. Try it free.',
    },
  };

export const serviceMaintenanceLogTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/machine-service-and-maintenance-log',
    title: 'Free Machine Service and Maintenance Log Template (PDF and Excel) | CivDocs',
    description: 'Free machine service and maintenance log template. Record planned services, breakdown repairs and expendables with hours or km, parts, costs, next service due and mechanic sign-off. PDF or Excel.',
    breadcrumbName: 'Machine service and maintenance log',
    h1: 'Free machine service and maintenance log template',
    intro: [
      'This free machine service and maintenance log is a one page record for one machine. It keeps planned services, breakdown repairs and expendables in separate sections, with the date, machine hours or km, work done, parts, costs and the next service due, plus upcoming services and mechanic sign-off.',
      'Download the PDF to print, or the Excel file, which adds up the cost of services, repairs and expendables for the machine.',
    ],
    downloads: downloads("civdocs-machine-service-and-maintenance-log-template"),
  preview: preview("civdocs-machine-service-and-maintenance-log-template", "Blank machine service and maintenance log template with planned services, breakdown repairs, expendables, upcoming services and sign-off"),
  included: {
      heading: "What's on the log",
      items: [
        'Machine, machine type, asset number, make and model, serial number or VIN, and service interval in hours or km',
        'Planned services: date, machine hours or km, service type, work done, parts and oils used, cost, next service due and mechanic',
        'Breakdown repairs: date, machine hours or km, fault or problem, repair done, parts, labour and other costs, invoice number and who repaired it',
        'Expendables: date, item, litres or quantity, cost and notes',
        'Upcoming services: service, due at hours or km, booked for date and notes',
        'Sign-off for the mechanic and the person who checked the log',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the machine details and the service interval at the top, and keep one log per machine.',
        'Record each planned service when it is done, with the hours or km at the time and when the next service is due.',
        'Record breakdown repairs as they happen, with the fault, the repair and the costs.',
        'Record expendables such as fuel, cutting edges and ripper tines as they are used.',
        'List upcoming services, have the mechanic sign, and keep the log with the machine records.',
      ],
    },
    feature: {
      heading: 'Service and maintenance history in CivDocs',
      text: "In CivDocs, each machine has its service history and maintenance history in one place. Planned services show on a timeline by hours, and a service can be recorded by uploading a service sheet, PDF or photo, creating a field service report in CivDocs, or ticking it as serviced. Older history can be brought in from a CSV or a Plant and Equipment Register spreadsheet. Maintenance covers breakdown repairs and expendables, and service, repair and expendable costs go into the machine's Earnings and upkeep.",
      href: '/features/plant-and-equipment/service-history',
      linkText: 'See service history in CivDocs',
      extraLinks: [
        {
          href: '/features/plant-and-equipment/maintenance',
          text: 'Maintenance, repairs and expendables',
        },
        {
          href: '/features/plant-and-equipment/service-reminders',
          text: 'Service reminders',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks keeps service history on each machine',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the machine service and maintenance log free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What is the difference between a service and a repair on the log?',
        answer: 'A planned service is scheduled maintenance done at set hours or km, such as a 250 hour service. A breakdown repair fixes a fault or problem. The log keeps them in separate sections so each is easy to find.',
      },
      {
        question: 'What counts as an expendable?',
        answer: 'Expendables are items used up as the machine works, such as fuel, cutting edges and ripper tines. The log has a section for them with the litres or quantity and the cost.',
      },
      {
        question: 'Does the Excel version add up costs?',
        answer: 'Yes. It adds up the cost of planned services, breakdown repairs and expendables, and shows a total cost for the machine.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'Daily machine checks, including whether a service is due.',
      },
      {
        href: '/free-tools/calculators/machine-profitability',
        title: 'Machine profitability calculator',
        text: 'Take servicing and maintenance costs off what a machine earned.',
      },
      {
        href: '/blog/service-and-maintenance-history-per-machine',
        title: 'Service and maintenance history per machine',
        text: 'Keeping service and repair records for each machine.',
      },
    ],
    cta: {
      heading: "Keep every machine's history in one place",
      text: 'CivDocs keeps service history and maintenance history on each machine, with service reminders by hours. Try it free.',
    },
  };

export const floatShiftDocketTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/float-shift-docket',
    title: 'Free Float Shift Docket Template (PDF and Excel) | CivDocs',
    description: 'Free float shift docket template. Record the machine moved, from job, to job, float, distance, waiting time and sign-off for one machine move. Download PDF or Excel.',
    breadcrumbName: 'Float shift docket',
    h1: 'Free float shift docket template',
    intro: [
      'This free float shift docket is a one page form for one machine move from one job to another. It records the client, the machine and attachments moved, where it was picked up and delivered, the float and driver, the distance, waiting time at pickup and delivery, and sign-off by the float driver and client supervisor.',
      'Download the PDF to print, or the Excel file, which adds up the waiting time at pickup and delivery.',
    ],
    downloads: downloads("civdocs-float-shift-docket-template"),
  preview: preview("civdocs-float-shift-docket-template", "Blank float shift docket template with machine moved, picked up from, delivered to, float, distance, waiting time and sign-off"),
  included: {
      heading: "What's on the docket",
      items: [
        'Float docket number, date, and whether the float was your own or a float company',
        'Client, client PO or order number, machine moved, make and model, asset or fleet number, attachments moved with the machine, and machine hours at pickup',
        'Picked up from and delivered to, with job name, site address, time on site and time left site',
        'Float company or own float, float rego and float driver',
        'Distance, kilometres over the agreed distance, waiting time at pickup and delivery, and other',
        'Condition and notes',
        'Sign-off for the float driver and the client supervisor',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the docket number, date, client and the machine being moved.',
        'Record the job the machine was picked up from and the job it was delivered to, with the times on site.',
        'Record the float, its rego and the driver.',
        'Write the distance between the two jobs and any waiting time at pickup or delivery.',
        'Have the float driver and client supervisor sign, and keep the docket so the float can be charged.',
      ],
    },
    feature: {
      heading: 'Float fees in CivDocs',
      text: "In CivDocs, float shift charges can have a flat rate, a distance threshold with a per-kilometre rate, and waiting time. A Google Maps lookup works out the driving distance between the two job pins. When a machine moves between jobs, CivDocs asks the operator if they want to add a float when they log their hours, and the float shows on that day's docket and goes onto the job ready to invoice.",
      href: '/features/plant-and-equipment/float-fees',
      linkText: 'See how CivDocs float fees work',
      extraLinks: [
        {
          href: '/industries/trucks-and-haulage/float-shifts',
          text: 'Float shifts for trucks and haulage',
        },
      ],
    },
    caseStudy: {
      heading: 'How Fogarty Earthmoving stopped missing float fees',
      text: "Fogarty Earthmoving used a paper docket book before CivDocs and kept missing attachments and float fees on invoices. Since March 2026, Morgan has used CivDocs, and those charges aren't getting missed anymore.",
      href: '/case-studies/fogarty-earthmoving',
      linkText: 'Read the Fogarty Earthmoving case study',
    },
    faqs: [
      {
        question: 'Is the float shift docket free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What is a float shift docket?',
        answer: 'A float shift docket is a record of one machine being moved by float from one job to another. It shows the machine, the two jobs, the float, the distance and any waiting time, so the float can be charged and there is a record if the charge is questioned.',
      },
      {
        question: 'Why record waiting time on a float?',
        answer: 'Waiting time at pickup or delivery is time the float spends on site without moving. If it is not written down, it is easy to forget when the float is charged.',
      },
      {
        question: 'Does the Excel version add up waiting time?',
        answer: 'Yes. It adds the waiting time at pickup and the waiting time at delivery to give a total in minutes.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-hire-day-docket',
        title: 'Plant hire day docket template',
        text: 'One machine, one job, one day, with attachments and sign-off.',
      },
      {
        href: '/blog/float-fees-plant-hire-how-to-charge',
        title: 'How to charge float fees',
        text: 'Charging floats in plant hire.',
      },
      {
        href: '/blog/float-waiting-time-charges-plant-hire',
        title: 'Float waiting time charges',
        text: 'Recording and charging waiting time on floats.',
      },
    ],
    cta: {
      heading: 'Stop losing floats between jobs',
      text: 'CivDocs asks the operator to add a float when a machine moves between jobs, and puts it on the docket ready to invoice. Try it free.',
    },
  };

export const excavatorPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/excavator-prestart-checklist',
    title: 'Free Excavator Prestart Checklist Template (PDF and Excel) | CivDocs',
    description: 'Free excavator prestart checklist template. Tracks, boom and arm, pins, bucket, quick hitch, hydraulics, cab and safety checks marked OK, N/A or Fault. PDF or Excel.',
    breadcrumbName: 'Excavator prestart checklist',
    h1: 'Free excavator prestart checklist template',
    intro: [
      'This free excavator prestart checklist is a one page form for checking one excavator before the shift starts. It groups the checks by area: the walk-around and tracks, the boom, arm and attachments including the quick hitch, hydraulics and fluids, and the cab and safety items.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      'On an excavator, the checks that matter most are the ones a general plant checklist tends to skip: track tension and the condition of the track pads, rollers, sprockets and idlers, cracks in the boom and arm, pins that are present and retained, and a quick hitch that is locked with its safety lock engaged.',
    ],
    notice: 'whs',
    downloads: downloads("civdocs-excavator-prestart-checklist-template"),
  preview: preview("civdocs-excavator-prestart-checklist-template", "Blank excavator prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '18 checks in 4 groups: walk-around and tracks, boom, arm and attachments, hydraulics and fluids, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the excavator, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should an excavator prestart include?',
        answer: 'An excavator prestart should cover the walk-around, track tension and undercarriage, the boom and arm, pins, the bucket and quick hitch, hydraulic hoses, fluids, and cab and safety items such as the seatbelt, horn, lights and fire extinguisher. This template lists those checks, grouped by area.',
      },
      {
        question: 'Why is the quick hitch on the checklist?',
        answer: 'A quick hitch holds the attachment on the excavator, so the checklist asks the operator to confirm it is locked and the safety lock is engaged. Check it again whenever the attachment is changed.',
      },
      {
        question: 'Can excavators have their own prestart in CivDocs?',
        answer: 'Yes. Prestarts in CivDocs can be customised for each machine type, including excavators.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/loader-prestart-checklist',
        title: 'Loader prestart checklist',
        text: 'One loader, before the shift starts.',
      },
      {
        href: '/free-tools/templates/skid-steer-prestart-checklist',
        title: 'Skid steer prestart checklist',
        text: 'One skid steer or posi track, before the shift starts.',
      },
      {
        href: '/blog/excavator-risk-assessment-australia-2026',
        title: 'Excavator risk assessment guide',
        text: 'Boom, arm, quick hitch, tracks and slew on excavators.',
      },
    ],
    cta: {
      heading: 'Get excavator prestarts off paper',
      text: 'CivDocs stores every excavator prestart against the machine and sends faults to the mechanic. Try it free.',
    },
  };

export const loaderPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/loader-prestart-checklist',
    title: 'Free Loader Prestart Checklist Template (PDF and Excel) | CivDocs',
    description: 'Free loader prestart checklist template. Bucket cutting edge and teeth, pins and bushes, articulation joint, tyres, hydraulics, fluids, cab and safety checks. PDF or Excel.',
    breadcrumbName: 'Loader prestart checklist',
    h1: 'Free loader prestart checklist template',
    intro: [
      'This free loader prestart checklist is a one page form for checking one loader before the shift starts. It starts at the bucket, moves through the pins and bushes, the articulation joint and the tyres, then covers hydraulics, fluids, the cab and safety items.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      'Loaders work the bucket and the articulation joint hard, so this checklist puts the cutting edge, teeth, wear plates and cracks in the bucket first, then play and grease in the pins and bushes, wear and leaks at the articulation joint, and tyre tread, cuts, pressure and wheel nuts.',
    ],
    notice: 'whs',
    downloads: downloads("civdocs-loader-prestart-checklist-template"),
  preview: preview("civdocs-loader-prestart-checklist-template", "Blank loader prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '15 checks in 4 groups: bucket and front end, articulation and tyres, hydraulics and fluids, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the loader, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should a loader prestart include?',
        answer: 'A loader prestart should cover the bucket cutting edge, teeth and wear plates, pins and bushes, the articulation joint, tyres and wheel nuts, hydraulic hoses and rams, fluids, and cab and safety items. This template lists those checks, grouped by area.',
      },
      {
        question: 'Why check pins and bushes on a loader?',
        answer: 'Pins and bushes wear and lose grease, and play in them shows up as movement in the bucket and linkage. The checklist asks the operator to check play, grease and wear before the shift.',
      },
      {
        question: 'Can loaders have their own prestart in CivDocs?',
        answer: 'Yes. Each machine type can have its own prestart checklist in CivDocs, so a loader can have loader checks.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/excavator-prestart-checklist',
        title: 'Excavator prestart checklist',
        text: 'One excavator, before the shift starts.',
      },
      {
        href: '/free-tools/templates/skid-steer-prestart-checklist',
        title: 'Skid steer prestart checklist',
        text: 'One skid steer or posi track, before the shift starts.',
      },
      {
        href: '/blog/loader-prestart-checklist-civil',
        title: 'Loader prestart checklist',
        text: 'What a loader operator should check on a daily prestart.',
      },
    ],
    cta: {
      heading: 'Get loader prestarts off paper',
      text: 'CivDocs stores every loader prestart against the machine and sends faults to the mechanic. Try it free.',
    },
  };

export const skidSteerPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/skid-steer-prestart-checklist',
    title: 'Free Skid Steer Prestart Checklist Template (PDF and Excel) | CivDocs',
    description: 'Free skid steer prestart checklist template for skid steers and posi tracks. Tyres or tracks, attachment, quick hitch, lift arms, auxiliary hydraulics, lap bar and safety. PDF or Excel.',
    breadcrumbName: 'Skid steer prestart checklist',
    h1: 'Free skid steer prestart checklist template',
    intro: [
      'This free skid steer prestart checklist is a one page form for checking one skid steer or posi track before the shift starts. It covers the tyres or tracks, the bucket or attachment, the quick hitch, the lift arms, hydraulics and auxiliary lines, fluids, and the cab including the lap bar.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      "Skid steers change attachments often, so the checklist asks whether the quick hitch is locked and the pins are engaged, and whether the attachment suits the day's work. It also covers the auxiliary hydraulic lines that drive attachments, and the lap bar in the cab.",
    ],
    notice: 'whs',
    downloads: downloads("civdocs-skid-steer-prestart-checklist-template"),
  preview: preview("civdocs-skid-steer-prestart-checklist-template", "Blank skid steer prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '15 checks in 4 groups: tyres, tracks and attachment, lift arms and hydraulics, fluids, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the skid steer, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should a skid steer prestart include?',
        answer: 'A skid steer prestart should cover the tyres or tracks, the bucket or attachment, the quick hitch, lift arms, hydraulic hoses and auxiliary lines, fluids, and cab and safety items including the seatbelt and lap bar. This template lists those checks, grouped by area.',
      },
      {
        question: 'Why check the quick hitch on a skid steer?',
        answer: 'The quick hitch holds the attachment on the machine. If it is not locked or the pins are not engaged, the attachment can come loose, so the checklist asks the operator to confirm it, and to check it again after every attachment change.',
      },
      {
        question: 'Does this checklist suit tracked skid steers?',
        answer: 'Yes. The first check covers tyres or tracks, including wear, damage, pressure or tension, so it works for wheeled skid steers and tracked machines such as posi tracks.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/excavator-prestart-checklist',
        title: 'Excavator prestart checklist',
        text: 'One excavator, before the shift starts.',
      },
      {
        href: '/free-tools/templates/loader-prestart-checklist',
        title: 'Loader prestart checklist',
        text: 'One loader, before the shift starts.',
      },
      {
        href: '/blog/skid-steer-prestart-checklist',
        title: 'Skid steer prestart checklist',
        text: 'What a skid steer prestart checklist should include.',
      },
    ],
    cta: {
      heading: 'Get skid steer prestarts off paper',
      text: 'CivDocs stores every skid steer prestart against the machine and sends faults to the mechanic. Try it free.',
    },
  };

export const dozerPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/dozer-prestart-checklist',
    title: 'Free Dozer Prestart Checklist Template (PDF and Excel) | CivDocs',
    description: 'Free dozer prestart checklist template for civil sites. Undercarriage, track tension, blade cutting edge and end bits, ripper teeth and shanks, fluids, hydraulics and cab. PDF or Excel.',
    breadcrumbName: 'Dozer prestart checklist',
    h1: 'Free dozer prestart checklist template',
    intro: [
      'This free dozer prestart checklist is a one page form for checking one dozer before the shift starts. It covers the walk-around and undercarriage, the blade and ripper, fluids and hydraulics, and the cab and safety items.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      'A dozer pushes with the blade and rips with the ripper, and it runs on tracks, so this checklist gives each of those its own group: track tension, rollers, sprockets, idlers and track pads, the blade cutting edge, end bits, pins and rams, and the ripper teeth, shanks, pins and rams. It also asks whether mud and rock have been cleared from the undercarriage.',
    ],
    notice: 'whs',
    downloads: downloads("civdocs-dozer-prestart-checklist-template"),
  preview: preview("civdocs-dozer-prestart-checklist-template", "Blank dozer prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '17 checks in 4 groups: walk-around and undercarriage, blade and ripper, fluids and hydraulics, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the dozer, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should a dozer prestart include?',
        answer: 'A dozer prestart should cover the walk-around, track tension and undercarriage, the blade and ripper, fluids, hydraulics, and cab and safety items. This template lists those checks, grouped by area.',
      },
      {
        question: 'Why check the undercarriage on a dozer?',
        answer: 'Track tension, rollers, sprockets, idlers and track pads wear with use, and mud and rock packed into the undercarriage add to that wear. The checklist puts these checks near the top of the walk-around.',
      },
      {
        question: 'Can dozers have their own prestart in CivDocs?',
        answer: 'Yes. Each machine type can have its own prestart checklist in CivDocs, so dozers can have dozer checks.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/excavator-prestart-checklist',
        title: 'Excavator prestart checklist',
        text: 'One excavator, before the shift starts.',
      },
      {
        href: '/free-tools/templates/loader-prestart-checklist',
        title: 'Loader prestart checklist',
        text: 'One loader, before the shift starts.',
      },
      {
        href: '/blog/dozer-prestart-checklist-civil',
        title: 'Dozer prestart checklist',
        text: 'What a dozer prestart should cover on a civil site.',
      },
    ],
    cta: {
      heading: 'Get dozer prestarts off paper',
      text: 'CivDocs stores every dozer prestart against the machine and sends faults to the mechanic. Try it free.',
    },
  };

export const waterCartPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/water-cart-prestart-checklist',
    title: 'Free Water Cart Prestart Checklist Template (PDF and Excel) | CivDocs',
    description: 'Free water cart prestart checklist template. Truck, tank mounts and lids, pump, spray bars, nozzles, valves and in-cab spray controls, plus cab and safety checks. PDF or Excel.',
    breadcrumbName: 'Water cart prestart checklist',
    h1: 'Free water cart prestart checklist template',
    intro: [
      'This free water cart prestart checklist is a one page form for checking one water cart before the shift starts. As well as the truck itself, it covers the tank, the pump and the spray system, including the in-cab spray controls.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      'A water cart is only useful if it can carry water and spray it, so this checklist goes past the truck checks. It asks about tank mounts and leaks, whether the fill point and lids seal, whether the pump runs without unusual noise or leaks, and whether the spray bars, nozzles, hoses, valves and in-cab spray controls work. Testing the spray system before leaving the yard catches a blocked nozzle before the cart reaches site.',
    ],
    notice: 'whs',
    downloads: downloads("civdocs-water-cart-prestart-checklist-template"),
  preview: preview("civdocs-water-cart-prestart-checklist-template", "Blank water cart prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '16 checks in 4 groups: truck, tank and pump, spray system, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the water cart, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should a water cart prestart include?',
        answer: "A water cart prestart should cover the truck's tyres, wheels, lights, mirrors, brakes and steering, fluids and leaks, the tank and lids, the pump, the spray bars, nozzles, hoses and valves, the in-cab spray controls, and cab and safety items. This template lists those checks, grouped by area.",
      },
      {
        question: 'When should the spray system be tested?',
        answer: 'Test the spray system before leaving the yard, so a blocked nozzle or a faulty valve is found before the cart is needed on site.',
      },
      {
        question: 'Can water carts have their own prestart in CivDocs?',
        answer: 'Yes. Each machine type can have its own prestart checklist in CivDocs, so water carts can have checks for the tank, pump and spray system.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/excavator-prestart-checklist',
        title: 'Excavator prestart checklist',
        text: 'One excavator, before the shift starts.',
      },
      {
        href: '/free-tools/templates/loader-prestart-checklist',
        title: 'Loader prestart checklist',
        text: 'One loader, before the shift starts.',
      },
      {
        href: '/blog/water-cart-prestart-checklist',
        title: 'Water cart prestart checklist',
        text: 'What operators should check on a water cart prestart.',
      },
    ],
    cta: {
      heading: 'Get water cart prestarts off paper',
      text: 'CivDocs stores every water cart prestart against the machine and sends faults to the mechanic. Try it free.',
    },
  };

export const tipperPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/tipper-prestart-checklist',
    title: 'Free Tipper Truck Prestart Checklist Template (PDF and Excel) | CivDocs',
    description: 'Free tipper truck prestart checklist template for haulage shifts. Tyres, brakes and air pressure, lights, body and tailgate, hoist, load cover, dog trailer, cab and safety. PDF or Excel.',
    breadcrumbName: 'Tipper truck prestart checklist',
    h1: 'Free tipper truck prestart checklist template',
    intro: [
      'This free tipper truck prestart checklist is a one page form for checking one tipper before a haulage shift starts. It covers tyres, brakes and lights, the body, tailgate and hoist, fluids, the dog trailer if one is towed, and the cab and safety items.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      'A tipper carries its load on public roads as well as on site, so this checklist includes the service brakes, park brake and air pressure if fitted, the headlights, indicators, brake lights and beacons, the tailgate locks and pins, the hoist, and the load cover or tarp if one is required. If the truck tows a dog trailer, there are checks for the coupling, safety chains, brakes, lights and body.',
    ],
    notice: 'whs',
    downloads: downloads("civdocs-tipper-prestart-checklist-template"),
  preview: preview("civdocs-tipper-prestart-checklist-template", "Blank tipper truck prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '18 checks in 4 groups: tyres, brakes and lights, body, tailgate and hoist, fluids and dog trailer, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the tipper, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should a tipper driver check before a shift?',
        answer: 'A tipper driver should check the tyres and wheel nuts, the service brakes, park brake and air pressure if fitted, the lights and beacons, fluids and leaks, the body, tailgate locks and pins, the hoist, the load cover if required, and cab and safety items including the fire extinguisher and first aid kit. This template lists those checks, grouped by area.',
      },
      {
        question: 'Does the checklist cover a dog trailer?',
        answer: "Yes. If the tipper tows a dog trailer, the checklist includes the coupling and safety chains, and the trailer's brakes, lights and body.",
      },
      {
        question: 'Can tippers have their own prestart in CivDocs?',
        answer: 'Yes. Each machine type can have its own prestart checklist in CivDocs, so tippers can have truck checks.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/excavator-prestart-checklist',
        title: 'Excavator prestart checklist',
        text: 'One excavator, before the shift starts.',
      },
      {
        href: '/free-tools/templates/loader-prestart-checklist',
        title: 'Loader prestart checklist',
        text: 'One loader, before the shift starts.',
      },
      {
        href: '/blog/tipper-truck-prestart-checklist-haulage',
        title: 'Tipper truck prestart checklist',
        text: 'What a tipper driver should check before a haulage shift.',
      },
    ],
    cta: {
      heading: 'Get tipper prestarts off paper',
      text: 'CivDocs stores every tipper prestart against the truck and sends faults to the mechanic. Try it free.',
    },
  };

export const articulatedDumpTruckPrestartTemplate: FreeToolPage = {
    kind: 'template',
    path: '/free-tools/templates/articulated-dump-truck-prestart-checklist',
    title: 'Free Articulated Dump Truck Prestart Checklist (PDF and Excel) | CivDocs',
    description: 'Free articulated dump truck (moxy) prestart checklist template. Articulation joint, tyres, brakes and steering, body and hoist, transmission oil, axles and diffs, cab and safety. PDF or Excel.',
    breadcrumbName: 'Articulated dump truck prestart checklist',
    h1: 'Free articulated dump truck prestart checklist template',
    intro: [
      'This free articulated dump truck prestart checklist is a one page form for checking one moxy or articulated dump truck before the shift starts. It starts with the articulation joint and driveline, then covers tyres, brakes and steering, the body and hoist, fluids including transmission oil, and the cab and safety items.',
      'Download the PDF to print, or the Excel file, which has a note column for each check and counts the faults marked.',
      'An articulated dump truck steers by bending at the joint between the cab and the body, and it hauls heavy loads over rough haul roads. This checklist puts the articulation joint first, looking for wear, play, leaks and damage to hoses around the joint, then leaks or damage around the axles and diffs, tyre tread, cuts and pressure, and whether the brakes hold and the steering responds.',
    ],
    notice: 'whs',
    downloads: downloads("civdocs-articulated-dump-truck-prestart-checklist-template"),
  preview: preview("civdocs-articulated-dump-truck-prestart-checklist-template", "Blank articulated dump truck prestart checklist template with checks grouped by area, faults found and sign-off"),
  included: {
      heading: "What's on the checklist",
      items: [
        'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
        '16 checks in 5 groups: articulation and driveline, tyres, brakes and steering, body and hoist, fluids, cab and safety',
        'OK, N/A or Fault for each check',
        'Blank rows for checks specific to this machine',
        'Faults found, with item number, fault, photo or note, and who it was reported to',
        'Machine OK to operate, yes or no, and who tagged it out if not',
        'Sign-off for the operator and a supervisor or mechanic',
      ],
    },
    howTo: {
      heading: 'How to use it',
      steps: [
        'Fill in the date, the articulated dump truck, asset number and machine hours or km at the start of the shift.',
        'Walk around the machine in the order of the groups and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
        'Write down any fault, add a photo or note, and record who you reported it to.',
        'Mark whether the machine is OK to operate. If it is not, record who tagged it out.',
        'Sign it, have a supervisor or mechanic sign if needed, and keep it with the machine records.',
      ],
    },
    feature: {
      heading: 'Prestarts in CivDocs',
      text: 'In CivDocs the operator does the prestart on their phone before the shift. A fault marked on a prestart notifies the mechanic and stays on the dashboard until it is fixed, and each machine type can have its own checklist. Every prestart is stored against the machine, so the history is there when you need it.',
      href: '/features/prestarts',
      linkText: 'See how CivDocs prestarts work',
      extraLinks: [
        {
          href: '/features/prestarts/custom-prestarts-by-machine-type',
          text: 'Custom prestarts by machine type',
        },
        {
          href: '/features/prestarts/fault-reporting',
          text: 'Prestart fault reporting',
        },
      ],
    },
    caseStudy: {
      heading: 'How JAL Civil Earthworks moved off paper prestarts',
      text: "JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch's team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.",
      href: '/case-studies/jal-civil-earthworks',
      linkText: 'Read the JAL Civil Earthworks case study',
    },
    faqs: [
      {
        question: 'Is the checklist free?',
        answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
      },
      {
        question: 'What should a moxy prestart include?',
        answer: 'A moxy prestart should cover the articulation joint, tyres, brakes and steering, the body and hoist, fluids including hydraulic and transmission oil, leaks or damage around the axles and diffs, and cab and safety items. This template lists those checks, grouped by area.',
      },
      {
        question: 'Why check the articulation joint?',
        answer: 'The articulation joint is where the truck bends to steer. Wear, play, leaks or damaged hoses around the joint affect steering and can get worse quickly on haul roads, so the checklist puts it first.',
      },
      {
        question: 'Can articulated dump trucks have their own prestart in CivDocs?',
        answer: 'Yes. Each machine type can have its own prestart checklist in CivDocs, so moxys can have their own checks.',
      },
      {
        question: 'Is this template a compliance document?',
        answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
      },
    ],
    related: [
      {
        href: '/free-tools/templates/plant-prestart-checklist',
        title: 'Plant prestart checklist',
        text: 'The general plant prestart checklist, for any machine.',
      },
      {
        href: '/free-tools/templates/excavator-prestart-checklist',
        title: 'Excavator prestart checklist',
        text: 'One excavator, before the shift starts.',
      },
      {
        href: '/free-tools/templates/loader-prestart-checklist',
        title: 'Loader prestart checklist',
        text: 'One loader, before the shift starts.',
      },
      {
        href: '/blog/articulated-dump-truck-moxy-prestart',
        title: 'Articulated dump truck prestart',
        text: 'What a moxy prestart should include.',
      },
    ],
    cta: {
      heading: 'Get dump truck prestarts off paper',
      text: 'CivDocs stores every prestart against the machine and sends faults to the mechanic. Try it free.',
    },
  };

export const templatePagesBatch2 = [truckLoadTallyTemplate, serviceMaintenanceLogTemplate, floatShiftDocketTemplate, excavatorPrestartTemplate, loaderPrestartTemplate, skidSteerPrestartTemplate, dozerPrestartTemplate, waterCartPrestartTemplate, tipperPrestartTemplate, articulatedDumpTruckPrestartTemplate];
