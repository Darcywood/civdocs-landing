import type { HubPage } from './types';

export const templatesHub: HubPage = {
  path: '/free-tools/templates',
  title: 'Free Templates for Civil Contractors and Plant Hire | CivDocs',
  description:
    'Free templates for civil contractors and plant hire: plant hire day docket, plant prestart checklist, daily site diary and weekly timesheet. PDF and Excel, no sign-up.',
  breadcrumbName: 'Free templates',
  h1: 'Free templates for civil contractors and plant hire',
  intro: [
    'These free templates cover the daily paperwork on civil and plant hire jobs: the plant hire day docket, the plant prestart checklist, the daily site diary and the weekly timesheet. Each one comes as a print-ready A4 PDF and an Excel file.',
    'Downloads are free and do not need a sign-up or an email address.',
  ],
  cards: [
    { href: '/free-tools/templates/plant-hire-day-docket', title: 'Plant hire day docket', text: 'One machine, one job, one day. Wet hire or dry hire, with machine hours, operator hours, attachments and sign-off.', cta: 'Get the template' },
    { href: '/free-tools/templates/plant-prestart-checklist', title: 'Plant prestart checklist', text: '23 checks marked OK, N/A or Fault, with a faults section and sign-off.', cta: 'Get the template' },
    { href: '/free-tools/templates/daily-site-diary', title: 'Daily site diary', text: 'Weather, work done, plant, labour, truck loads, delays and daily tasks for one job, one day.', cta: 'Get the template' },
    { href: '/free-tools/templates/weekly-timesheet', title: 'Weekly timesheet', text: 'Monday to Sunday hours with blank allowance fields and sign-off.', cta: 'Get the template' },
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
    { href: '/free-tools/calculators', title: 'Free calculators', text: 'Plant hire rate, machine utilisation and truck loads.' },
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
  ],
  about: {
    heading: 'How the calculators work',
    paragraphs: [
      'Each calculator runs in your browser and uses only the figures you enter. CivDocs does not supply market rates, densities or targets. Use your own figures, and check results against your own costs, contracts and records.',
    ],
  },
  faqs: [
    { question: 'Are the calculators free?', answer: 'Yes. All three calculators are free to use, with no sign-up or email needed.' },
    { question: 'Are the results exact?', answer: 'Results are estimates based on the figures you enter. Check them against your own costs, contracts and records before you quote or invoice.' },
    { question: 'Do the calculators use market rates?', answer: 'No. The figures filled in are example values so you can see how each calculator works. Replace them with your own numbers.' },
  ],
  related: [
    { href: '/free-tools/templates', title: 'Free templates', text: 'Day docket, prestart checklist, site diary and weekly timesheet.' },
    { href: '/free-tools', title: 'All free tools', text: 'Risk assessment generator, capability statement generator and CSV to KML converter.' },
  ],
  cta: { heading: 'See the numbers from your own jobs', text: 'CivDocs records dockets, machine hours and truck loads, and shows machine utilisation and profitability. Try it free.' },
};
