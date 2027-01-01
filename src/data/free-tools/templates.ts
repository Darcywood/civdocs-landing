import type { FreeToolPage } from './types';

const FILES = '/free-tools/templates/files';
const PREVIEWS = '/free-tools/templates/previews';

function preview(file: string, name: string, alt: string) {
  return {
    heading: 'Preview',
    src: `${PREVIEWS}/${file}-1.png`,
    fullHref: `${FILES}/${file}.pdf`,
    alt,
    width: 909,
    height: 1287,
    caption: 'Preview of the blank PDF. Open the PDF to see it full size.',
  };
}

function downloads(file: string) {
  return [
    { format: 'PDF' as const, href: `${FILES}/${file}.pdf` },
    { format: 'Excel' as const, href: `${FILES}/${file}.xlsx` },
  ];
}

export const dayDocketTemplate: FreeToolPage = {
  kind: 'template',
  path: '/free-tools/templates/plant-hire-day-docket',
  title: 'Free Plant Hire Day Docket Template (Wet and Dry Hire) | CivDocs',
  description:
    'Free plant hire day docket template for wet and dry hire. Record machine hours, operator hours, attachments, float and standby, then get it signed. PDF and Excel.',
  breadcrumbName: 'Plant hire day docket',
  h1: 'Free plant hire day docket template',
  intro: [
    'This free plant hire day docket template records one machine on one job for one day, for wet hire or dry hire. It has lines for machine hours, operator labour hours and travel, plus attachments, float shifts, standby, materials and a sign-off from the operator and the client supervisor.',
    'Download the PDF to print, or the Excel file to fill in on a computer. The Excel file works out total hours from the start, finish and break times.',
  ],
  downloads: downloads('civdocs-plant-hire-day-docket-template'),
  preview: preview(
    'civdocs-plant-hire-day-docket-template',
    'Plant hire day docket',
    'Blank plant hire day docket template with job, machine, hours, attachments, dry hire condition and sign-off sections',
  ),
  included: {
    heading: "What's on the docket",
    items: [
      'Docket number, date, and a tick box for wet hire or dry hire',
      'Client, job name or site, client PO or order number, and the client\'s own docket number',
      'Machine, make and model, asset or fleet number, operator and supervisor on site',
      'Hours table with start, finish, break, total, normal and overtime, on separate lines for machine hours, operator labour hours and travel',
      'Attachments such as GPS, UTS, hammer or bucket, plus float shifts and standby or delay with the reason',
      'Materials and charges, with docket or reference number, quantity and unit',
      'Work completed today',
      'Dry hire only: hour meter, fuel level, condition and attachments sent, recorded when the machine goes out and comes back',
      'Sign-off for the operator and the client supervisor',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Fill in one docket per machine, per job, per day, and tick wet hire or dry hire.',
      'Write start, finish and break times. Keep machine hours, operator labour hours and travel on their own lines so each can be charged the way you agreed with the client.',
      'Add attachments, float shifts, standby and any materials or charges for the day.',
      'For dry hire, record the hour meter, fuel and condition when the machine goes out and when it comes back.',
      'Have the operator and the client supervisor sign it, then keep a copy with your invoice records.',
    ],
  },
  feature: {
    heading: 'Day dockets in CivDocs',
    text: 'In CivDocs the operator fills in the day docket on their phone. Machine hours and operator labour hours are kept separate, attachments, float shifts and materials can be added, and the supervisor can sign off by SMS. Approved dockets go into invoicing, so the hours on the docket are the hours on the invoice.\n\nIn CivDocs you upload your logo once in Settings > Organisations, and every day docket goes out branded with your logo and company colours. See [custom day dockets](/features/logbook/custom-day-dockets).',
    href: '/features/logbook/day-dockets',
    linkText: 'See how CivDocs day dockets work',
    extraLinks: [
      { href: '/plant-hire/wet-hire-dockets', text: 'Wet hire dockets' },
      { href: '/plant-hire/dry-hire', text: 'Dry hire records' },
      { href: '/features/logbook/supervisor-sign-off', text: 'Supervisor sign-off' },
    ],
  },
  caseStudy: {
    heading: 'How Dirt Tech NT uses day dockets',
    text: 'Dirt Tech NT runs a dozer and earthmoving fleet in the Northern Territory and charges hourly wet hire for the machine and hourly labour separately. Before CivDocs they used paper dockets, and the biggest headache was remembering what hours the dozers had done. With CivDocs, digital day dockets keep machine hours and operator labour hours separate, so wet hire billing matches what the dozers actually worked.',
    href: '/case-studies/dirt-tech-nt',
    linkText: 'Read the Dirt Tech NT case study',
  },
  faqs: [
    {
      question: 'Is the plant hire day docket template free?',
      answer: 'Yes. The PDF and Excel versions are free to download and use. You do not need an account or an email address.',
    },
    {
      question: 'Can I use this docket for wet hire and dry hire?',
      answer: 'Yes. Tick wet hire or dry hire at the top. For dry hire, use the condition section to record the hour meter, fuel level, condition and attachments when the machine goes out and comes back.',
    },
    {
      question: 'Why are machine hours and operator hours on separate lines?',
      answer: 'On wet hire, some businesses charge machine hours and operator labour hours separately, and travel can be charged differently again. Separate lines keep each one clear for the client and for invoicing.',
    },
    {
      question: 'Does the Excel version calculate hours?',
      answer: 'Yes. Enter the start, finish and break, and the total hours column works out finish minus start, less the break. It also handles a finish time after midnight. Normal and overtime are filled in by hand.',
    },
    {
      question: 'Can I put my own company name on it?',
      answer: 'Yes. Write or type your company name in the space at the top. In the Excel file you can also add your logo. If you want every docket branded automatically, CivDocs puts your uploaded logo and company colours on each digital day docket.',
    },
  ],
  related: [
    { href: '/free-tools/templates', title: 'All free templates', text: 'Prestart checklist, daily site diary and weekly timesheet.' },
    { href: '/free-tools/calculators/wet-and-dry-plant-hire-rate', title: 'Wet and dry plant hire rate calculator', text: 'Work out an hourly and daily rate from your own costs.' },
    { href: '/blog/what-is-plant-hire-docket-australia-2026', title: 'What is a plant hire docket?', text: 'What goes on a docket and why it matters for billing.' },
    { href: '/plant-hire/day-docket-books', title: 'Day docket books and templates', text: 'Day docket books and templates compared with branded digital day dockets.' },
  ],
  cta: {
    heading: 'Stop chasing paper dockets',
    text: 'CivDocs puts day dockets, supervisor sign-off and invoicing in one place. Try it free.',
  },
};

export const prestartTemplate: FreeToolPage = {
  kind: 'template',
  path: '/free-tools/templates/plant-prestart-checklist',
  title: 'Free Plant Prestart Checklist Template (PDF and Excel) | CivDocs',
  description:
    'Free plant prestart checklist template for civil and plant hire machines. 23 checks marked OK, N/A or Fault, a faults section and sign-off. Download PDF or Excel.',
  breadcrumbName: 'Plant prestart checklist',
  h1: 'Free plant prestart checklist template',
  intro: [
    'This free plant prestart checklist template is a one page form for checking one machine before the shift starts. It lists 23 checks, each marked OK, N/A or Fault, with blank rows for checks specific to the machine, a faults section, and sign-off for the operator and a supervisor or mechanic.',
    'Download the PDF to print, or the Excel file, which has a drop-down for each result and counts the faults found.',
  ],
  downloads: downloads('civdocs-plant-prestart-checklist-template'),
  notice: 'whs',
  preview: preview(
    'civdocs-plant-prestart-checklist-template',
    'Plant prestart checklist',
    'Blank plant prestart checklist template with 23 checks, faults found and sign-off sections',
  ),
  included: {
    heading: "What's on the checklist",
    items: [
      'Date, start time, operator, company, project or job, machine, asset number and machine hours or km',
      '23 checks, from flashing light, fire extinguisher and fluids through to tracks, tyres, hoses and noise',
      'OK, N/A or Fault for each check',
      'Blank rows for checks specific to the machine',
      'Faults found, with item number, fault, photo or note, and who it was reported to',
      'Machine OK to operate, yes or no, and who tagged it out if not',
      'Sign-off for the operator and a supervisor or mechanic',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Fill in the date, machine, asset number and machine hours or km at the start of the shift.',
      'Walk around the machine and mark each check OK, N/A or Fault. Use the blank rows for checks your machine needs.',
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
      { href: '/features/prestarts/fault-reporting', text: 'Prestart fault reporting' },
      { href: '/features/prestarts/custom-prestarts-by-machine-type', text: 'Custom prestarts by machine type' },
    ],
  },
  caseStudy: {
    heading: 'How JAL Civil Earthworks moved off paper prestarts',
    text: 'JAL Civil Earthworks used paper dockets and paper morning prestarts before CivDocs. Since January 2026, John Lynch\'s team has used CivDocs for digital prestarts, day dockets and the service and maintenance history on each machine.',
    href: '/case-studies/jal-civil-earthworks',
    linkText: 'Read the JAL Civil Earthworks case study',
  },
  faqs: [
    {
      question: 'Is the plant prestart checklist template free?',
      answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
    },
    {
      question: 'What does a plant prestart checklist cover?',
      answer: 'This template covers 23 checks on the machine before the shift, including the flashing light, fire extinguisher, fluids, steering, windows and mirrors, lights, tracks or tyres, hoses and guards. Blank rows let you add checks specific to your machine.',
    },
    {
      question: 'Can I change the checks for different machines?',
      answer: 'Yes. Use the blank rows for checks specific to the machine, and follow the maker\'s manual for the checks your machine needs. In the Excel file you can edit the check names.',
    },
    {
      question: 'Is this template a compliance document?',
      answer: 'No. It is a blank record-keeping form. It does not provide WHS or compliance advice, and you need to check it suits your machines and site requirements.',
    },
  ],
  related: [
    { href: '/free-tools/templates', title: 'All free templates', text: 'Day docket, daily site diary and weekly timesheet.' },
    { href: '/blog/digital-prestart-checklist-machine-types', title: 'Digital prestart checklists by machine type', text: 'How prestart checks differ between machines.' },
    { href: '/blog/dozer-prestart-checklist-civil', title: 'Dozer prestart checklist', text: 'Prestart checks for dozers on civil sites.' },
  ],
  cta: {
    heading: 'Get prestarts off paper',
    text: 'CivDocs stores every prestart against the machine and sends faults to the mechanic. Try it free.',
  },
};

export const siteDiaryTemplate: FreeToolPage = {
  kind: 'template',
  path: '/free-tools/templates/daily-site-diary',
  title: 'Free Daily Site Diary Template for Civil Sites (PDF, Excel) | CivDocs',
  description:
    'Free daily site diary template for civil and earthworks sites. Record weather, work done, plant, labour, truck loads, delays and daily tasks. Download PDF or Excel.',
  breadcrumbName: 'Daily site diary',
  h1: 'Free daily site diary template',
  intro: [
    'This free daily site diary template is a one page record of one job for one day, filled in by the supervisor or leading hand. It covers the weather, work done by area or scope, plant and labour on site, deliveries and truck loads, delays, instructions and variations, and site notes and photos.',
    'Download the PDF to print, or the Excel file, which totals plant hours, labour hours and truck loads.',
  ],
  downloads: downloads('civdocs-daily-site-diary-template'),
  preview: preview(
    'civdocs-daily-site-diary-template',
    'Daily site diary',
    'Blank daily site diary template with weather, work done, plant, labour, truck loads, delays and sign-off sections',
  ),
  included: {
    heading: "What's in the diary",
    items: [
      'Project or job, job number, date, client, who wrote it, and site hours',
      'Weather for the morning and afternoon, with temperature, rain, wind and hours lost',
      'Work done today by area or scope, with quantity and unit',
      'Plant and machines on site, with operator and hours',
      'Labour on site, with name, role and hours',
      'Deliveries, truck loads and dockets received, with material, supplier or truck, docket number, loads, quantity and unit',
      'Delays, instructions and variations',
      'Site notes, visitors and photos taken',
      'Daily checklist tasks: prestarts done, docket photos uploaded, loads recorded and site left safe, plus two blank tasks',
      'Supervisor sign-off',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Start a new diary page for each job, each day.',
      'Record the weather in the morning and afternoon, and any hours lost.',
      'Write down the work done by area or scope, and list the machines and people on site with their hours.',
      'Record deliveries and truck loads with the docket numbers.',
      'Note delays, instructions, variations, visitors and photos, tick the daily tasks, and sign it off.',
    ],
  },
  feature: {
    heading: 'Site diary in CivDocs',
    text: 'In CivDocs the site diary sits with the job. Supervisors can add daily tasks, notes and photos, and docket photos from the day can be kept with the diary and the project scope, so the record of what happened on site is in one place.',
    href: '/features/site-diary',
    linkText: 'See how the CivDocs site diary works',
    extraLinks: [
      { href: '/features/site-diary/daily-tasks-notes-photos', text: 'Daily tasks, notes and photos' },
      { href: '/features/site-diary/docket-photos', text: 'Docket photos in the site diary' },
    ],
  },
  caseStudy: {
    heading: 'How Shine Excavations keeps track of each project',
    text: 'Shine Excavations is a plant hire and earthworks business in Victoria doing subdivisions and rural earthworks. Before CivDocs they used paper logbooks and paper forms. Since April 2026, the main win has been being able to keep track of costs on the project.',
    href: '/case-studies/shine-excavations',
    linkText: 'Read the Shine Excavations case study',
  },
  faqs: [
    {
      question: 'Is the daily site diary template free?',
      answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
    },
    {
      question: 'Who fills in a daily site diary?',
      answer: 'Usually the site supervisor or leading hand fills it in at the end of the day, while the details of the work, weather, plant and deliveries are still fresh.',
    },
    {
      question: 'What should a site diary record?',
      answer: 'A site diary usually records the date and job, weather, work done, plant and labour on site, deliveries and truck loads, delays, instructions and variations, visitors and photos.',
    },
    {
      question: 'Does the Excel version add up hours and loads?',
      answer: 'Yes. The Excel file totals plant hours, labour hours and truck loads as you enter them.',
    },
  ],
  related: [
    { href: '/free-tools/templates', title: 'All free templates', text: 'Day docket, prestart checklist and weekly timesheet.' },
    { href: '/free-tools/calculators/truck-loads', title: 'Truck loads calculator', text: 'Work out how many truck loads a volume of material needs.' },
    { href: '/blog/site-diary-daily-tasks-notes-photos', title: 'Site diary daily tasks, notes and photos', text: 'How supervisors keep the daily record in CivDocs.' },
  ],
  cta: {
    heading: 'Keep the daily site record with the job',
    text: 'CivDocs keeps site diary notes, photos and daily tasks with the project. Try it free.',
  },
};

export const timesheetTemplate: FreeToolPage = {
  kind: 'template',
  path: '/free-tools/templates/weekly-timesheet',
  title: 'Free Weekly Timesheet Template with Allowances (PDF, Excel) | CivDocs',
  description:
    'Free weekly timesheet template for civil crews. Monday to Sunday with start, finish, break and hours, plus blank allowance fields for site, meal or travel. PDF and Excel.',
  breadcrumbName: 'Weekly timesheet',
  h1: 'Free weekly timesheet template',
  intro: [
    'This free weekly timesheet template records one worker for one week, Monday to Sunday. Each day has two lines, so a split day across two projects or scopes can be recorded, and a blank allowances table lets the worker list allowances such as site, meal or travel with the day and job they relate to.',
    'Download the PDF to print, or the Excel file, which works out hours for each line and the total for the week.',
  ],
  downloads: downloads('civdocs-weekly-timesheet-template'),
  notice: 'payroll',
  preview: preview(
    'civdocs-weekly-timesheet-template',
    'Weekly timesheet',
    'Blank weekly timesheet template with Monday to Sunday hours, allowances and sign-off sections',
  ),
  included: {
    heading: "What's on the timesheet",
    items: [
      'Employee name, week starting and supervisor',
      'Monday to Sunday, with two lines per day, date, project or job, and scope or task',
      'Start, finish, break in minutes and hours for each line',
      'Total hours for the week',
      'Blank allowances table with day, project or job, allowance, quantity, unit and notes',
      'Notes for the supervisor',
      'Sign-off for the employee and the supervisor',
    ],
  },
  howTo: {
    heading: 'How to use it',
    steps: [
      'Write the employee name, the week starting date and the supervisor.',
      'For each day, record the project, scope, start, finish and break. Use the second line if the day was split across two projects or scopes.',
      'List each allowance claimed in the allowances table, with the day and project it relates to.',
      'Add any notes for the supervisor.',
      'The employee and supervisor sign it, then it goes to payroll.',
    ],
  },
  feature: {
    heading: 'Timesheets and allowances in CivDocs',
    text: 'In CivDocs, crew hours are recorded against the job and signed off by the supervisor. CivDocs handles EBA and CFMEU allowances automatically, so site, meal and travel allowances are worked out from the hours and the job instead of being added by hand at payroll time. Approved hours can then go through to payroll.',
    href: '/features/timesheets-and-leave',
    linkText: 'See how CivDocs timesheets work',
    extraLinks: [
      { href: '/features/payroll/allowances', text: 'Allowances in CivDocs payroll' },
      { href: '/civil-contractors/timesheets', text: 'Timesheets for civil contractors' },
    ],
  },
  caseStudy: {
    heading: 'How Bellcon Projects records crew hours',
    text: 'Bellcon Projects is a Brisbane civil contractor. Before CivDocs, everyone was SMSing their hours to the boss, with no real record of the work. Since April 2026, Bellcon has used CivDocs timesheets for clean, accurate records of where crew members were and when, along with prestarts and job scheduling.',
    href: '/case-studies/bellcon-projects',
    linkText: 'Read the Bellcon Projects case study',
  },
  faqs: [
    {
      question: 'Is the weekly timesheet template free?',
      answer: 'Yes. The PDF and Excel versions are free to download and use, with no account or email needed.',
    },
    {
      question: 'Does the timesheet include allowance rates?',
      answer: 'No. The allowances table is blank so you can write the allowance, quantity and unit. It does not include award or agreement rates.',
    },
    {
      question: 'How does CivDocs handle allowances?',
      answer: 'CivDocs handles EBA and CFMEU allowances automatically. Site allowance is calculated based on the job and hours worked, meal and crib allowances are triggered past threshold hours, and travel is applied per day worked.',
    },
    {
      question: 'Does the Excel version calculate hours?',
      answer: 'Yes. Each line works out finish minus start, less the break, including a finish after midnight, and the total for the week adds up every line.',
    },
    {
      question: 'Can a worker record two projects on one day?',
      answer: 'Yes. Each day has two lines, so a day split across two projects or scopes can be recorded.',
    },
  ],
  related: [
    { href: '/free-tools/templates', title: 'All free templates', text: 'Day docket, prestart checklist and daily site diary.' },
    { href: '/blog/weekly-timesheet-sign-off-supervisors', title: 'Weekly timesheet sign-off', text: 'How supervisors check and sign off weekly timesheets.' },
    { href: '/blog/site-allowances-payroll-civil-crews', title: 'Site allowances for civil crews', text: 'How site allowances are recorded with payroll hours.' },
  ],
  cta: {
    heading: 'Stop chasing timesheets at the end of the week',
    text: 'CivDocs records crew hours against the job and handles EBA and CFMEU allowances automatically. Try it free.',
  },
};

export const templatePages = [dayDocketTemplate, prestartTemplate, siteDiaryTemplate, timesheetTemplate];
