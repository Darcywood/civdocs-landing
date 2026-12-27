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
    { href: '/free-tools', title: 'All free tools', text: 'Risk assessment generator, capability statement generator and CSV to KML converter.' },
  ],
  cta: { heading: 'Ready to move off paper?', text: 'CivDocs handles day dockets, prestarts, site diaries and timesheets on the phone. Try it free.' },
};
