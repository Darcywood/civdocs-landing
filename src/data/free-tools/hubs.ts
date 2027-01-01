import type { HubPage } from './types';

export const templatesHub: HubPage = {
  path: '/free-tools/templates',
  title: 'Free Templates for Civil Contractors and Plant Hire | CivDocs',
  description:
    'Free templates for civil contractors and plant hire: day dockets, prestart checklists, site diaries, timesheets, load tallies and service logs. PDF and Excel.',
  breadcrumbName: 'Free templates',
  h1: 'Free templates for civil contractors and plant hire',
  intro: [
    'These free templates cover the daily paperwork on civil and plant hire jobs: the plant hire day docket, the plant prestart checklist, the daily site diary, the weekly timesheet, the truck load tally sheet, the machine service and maintenance log, the float shift docket, and prestart checklists for excavators, loaders, skid steers, dozers, water carts, tippers and articulated dump trucks. Each one comes as a print-ready A4 PDF and an Excel file.',
    'Downloads are free and do not need a sign-up or an email address.',
  ],
  cards: [
    { href: '/free-tools/templates/plant-hire-day-docket', title: 'Plant hire day docket', text: 'One machine, one job, one day. Wet hire or dry hire, with machine hours, operator hours, attachments and sign-off.', cta: 'Get the template' },
    { href: '/plant-hire/day-docket-books', title: 'Day docket books and templates', text: 'Day docket books and templates compared with branded digital day dockets.', cta: 'Read more' },
    { href: '/free-tools/templates/plant-prestart-checklist', title: 'Plant prestart checklist', text: '23 checks marked OK, N/A or Fault, with a faults section and sign-off.', cta: 'Get the template' },
    { href: '/free-tools/templates/daily-site-diary', title: 'Daily site diary', text: 'Weather, work done, plant, labour, truck loads, delays and daily tasks for one job, one day.', cta: 'Get the template' },
    { href: '/free-tools/templates/weekly-timesheet', title: 'Weekly timesheet', text: 'Monday to Sunday hours with blank allowance fields and sign-off.', cta: 'Get the template' },
    { href: '/free-tools/templates/truck-load-tally-sheet', title: 'Truck load tally sheet', text: 'One site, one day. Each load by truck rego, material, tonnes or m3 and docket number, with daily totals.', cta: 'Get the template' },
    { href: '/free-tools/templates/machine-service-and-maintenance-log', title: 'Machine service and maintenance log', text: 'Planned services, breakdown repairs and expendables for one machine, with costs and next service due.', cta: 'Get the template' },
    { href: '/free-tools/templates/float-shift-docket', title: 'Float shift docket', text: 'One machine move, from one job to another, with distance, waiting time and sign-off.', cta: 'Get the template' },
    { href: '/free-tools/templates/excavator-prestart-checklist', title: 'Excavator prestart checklist', text: 'Tracks, boom and arm, pins, bucket, quick hitch, hydraulics, cab and safety.', cta: 'Get the template' },
    { href: '/free-tools/templates/loader-prestart-checklist', title: 'Loader prestart checklist', text: 'Bucket, pins and bushes, articulation joint, tyres, hydraulics, fluids, cab and safety.', cta: 'Get the template' },
    { href: '/free-tools/templates/skid-steer-prestart-checklist', title: 'Skid steer prestart checklist', text: 'Tyres or tracks, attachment, quick hitch, lift arms, auxiliary hydraulics and lap bar.', cta: 'Get the template' },
    { href: '/free-tools/templates/dozer-prestart-checklist', title: 'Dozer prestart checklist', text: 'Undercarriage, blade cutting edge and end bits, ripper, fluids, hydraulics and cab.', cta: 'Get the template' },
    { href: '/free-tools/templates/water-cart-prestart-checklist', title: 'Water cart prestart checklist', text: 'Truck, tank and lids, pump, spray bars, nozzles, valves and in-cab spray controls.', cta: 'Get the template' },
    { href: '/free-tools/templates/tipper-prestart-checklist', title: 'Tipper truck prestart checklist', text: 'Tyres, brakes and air pressure, lights, body and tailgate, hoist, load cover and dog trailer.', cta: 'Get the template' },
    { href: '/free-tools/templates/articulated-dump-truck-prestart-checklist', title: 'Articulated dump truck prestart checklist', text: 'Articulation joint, tyres, brakes and steering, body and hoist, transmission oil, axles and diffs.', cta: 'Get the template' },
  ],
  about: {
    heading: 'PDF or Excel',
    paragraphs: [
      'The PDF versions are set up for A4 printing, with space at the top for your company name. The Excel versions can be filled in on a computer and work out hours and totals where it helps, such as total hours on the day docket and timesheet.',
      'Each template has a small CivDocs credit in the footer. You can add your own company name and logo.',
    ],
  },
  faqs: [
    { question: 'Are the templates free?', answer: 'Yes. Every template is free to download as a PDF and an Excel file, with no sign-up or email needed.' },
    { question: 'Can I edit the templates?', answer: 'Yes. The Excel files can be edited, so you can change labels, add your company name and logo, and add rows.' },
    { question: 'Do the templates include SWMS or award rates?', answer: 'No. These templates are blank record-keeping forms. They do not include SWMS, award rates or compliance advice.' },
  ],
  related: [
    { href: '/free-tools/calculators', title: 'Free calculators', text: 'Plant hire rate, machine utilisation, truck loads, machine profitability and fuel use.' },
    { href: '/free-tools', title: 'All free tools', text: 'Risk assessment generator, capability statement generator and CSV to KML converter.' },
  ],
  cta: { heading: 'Ready to move off paper?', text: 'CivDocs handles day dockets, prestarts, site diaries and timesheets on the phone. Try it free.' },
};

export const calculatorsHub: HubPage = {
  path: '/free-tools/calculators',
  title: 'Free Calculators for Civil Contractors and Plant Hire | CivDocs',
  description:
    'Free calculators for civil contractors and plant hire: wet and dry plant hire rate, machine utilisation and truck loads. No sign-up. Results are estimates.',
  breadcrumbName: 'Free calculators',
  h1: 'Free calculators for civil contractors and plant hire',
  intro: [
    'These free calculators work out a wet or dry plant hire rate, machine utilisation, and how many truck loads a volume of material needs. Each calculator shows its formula and a worked example on the page.',
    'They are free to use with no sign-up. The figures filled in are example values, and results are estimates.',
  ],
  cards: [
    { href: '/free-tools/calculators/wet-and-dry-plant-hire-rate', title: 'Wet and dry plant hire rate calculator', text: 'Hourly and daily rate from your own owning and running costs, overhead and markup.', cta: 'Open calculator' },
    { href: '/free-tools/calculators/machine-utilisation', title: 'Machine utilisation calculator', text: 'Utilisation, idle hours, progress against a target and the cost of idle time.', cta: 'Open calculator' },
    { href: '/free-tools/calculators/truck-loads', title: 'Truck loads calculator', text: 'Loads needed from bank volume, bulking, density, truck volume and payload.', cta: 'Open calculator' },
    { href: '/free-tools/calculators/machine-profitability', title: 'Machine profitability calculator', text: 'Revenue minus fuel, repayments or hire-in, servicing and maintenance for one machine.', cta: 'Open calculator' },
    { href: '/free-tools/calculators/fuel-use-and-fuel-levy', title: 'Fuel use and fuel levy calculator', text: 'Litres used, fuel cost, and a fuel levy as a percentage or against a budgeted fuel rate.', cta: 'Open calculator' },
  ],
  about: {
    heading: 'How the calculators work',
    paragraphs: [
      'Each calculator runs in your browser and uses only the figures you enter. CivDocs does not supply market rates, densities or targets. Use your own figures, and check results against your own costs, contracts and records.',
    ],
  },
  faqs: [
    { question: 'Are the calculators free?', answer: 'Yes. All five calculators are free to use, with no sign-up or email needed.' },
    { question: 'Are the results exact?', answer: 'Results are estimates based on the figures you enter. Check them against your own costs, contracts and records before you quote or invoice.' },
    { question: 'Do the calculators use market rates?', answer: 'No. The figures filled in are example values so you can see how each calculator works. Replace them with your own numbers.' },
  ],
  related: [
    { href: '/free-tools/templates', title: 'Free templates', text: 'Day docket, prestart checklists, site diary, timesheet, load tally, service log and float docket.' },
    { href: '/free-tools', title: 'All free tools', text: 'Risk assessment generator, capability statement generator and CSV to KML converter.' },
  ],
  cta: { heading: 'See the numbers from your own jobs', text: 'CivDocs records dockets, machine hours and truck loads, and shows machine utilisation and profitability. Try it free.' },
};
