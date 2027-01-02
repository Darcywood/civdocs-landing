import type { ContentPageData } from '@/data/pages/types';

export const civilContractorsTimesheets: ContentPageData = {
  slug: 'timesheets',
  route: '/civil-contractors/timesheets',
  title: 'Civil Construction Timesheet App: Hours Costed to Project Scope | CivDocs',
  description:
    'CivDocs timesheets for civil crews. Pick the project and scope, log hours and allowances, split a day across scopes, then submit the week for supervisor sign-off and payroll.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Civil Contractors', href: '/civil-contractors' },
    { name: 'Timesheets' },
  ],
  h1: 'Civil construction timesheet app with hours costed to project scope',
  topAnswer:
    "CivDocs timesheets are a civil construction timesheet app for crews on civil projects. Each person picks the project and the project scope they worked on, logs their hours and allowances, and can split a day across scopes. The week is submitted to a supervisor or admin, and once it's signed off the hours go to payroll and project costs.",
  audience: 'For Australian civil contractors whose crews log hours on their own projects.',
  proof: {
    text: '"I don\'t have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it\'s stayed that way."',
    attribution: 'Jacko, Elev8 Earthworks',
  },
  screenshot: {
    src: '/images/device/m-timesheet-entry.webp',
    alt: 'CivDocs timesheet on a phone with a day logged against a project and scope',
    caption: 'CivDocs timesheet on a phone with a day logged against a project and scope',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'hours-that-never-made-it-onto-the-right-job',
      h2: 'Hours that never made it onto the right job',
      body: 'Paper timesheets came back to the office at the end of the week, often without saying which part of the project the hours were for. Someone then had to work out which scope the labour belonged to, retype the hours for payroll, and chase anyone who hadn\'t handed theirs in.\n\nWith CivDocs, the crew logs hours on the phone against the project and the scope, so the labour cost is on the right scope from the start.',
    },
    {
      id: 'how-the-crew-logs-a-day',
      h2: 'How the crew logs a day',
      body: 'Timesheets are for civil contractor view mode, under My Shifts in the sidebar. Plant hire view mode uses the [logbook](/features/logbook) instead.\n\n1. **Pick the project.** If they\'re scheduled to a project, it\'s selected automatically.\n2. **Enter the hours** they\'ve done for the day.\n3. **Add any allowances.**\n4. **Select the project scope,** what they were doing that day, so their hours go against that scope.\n\nOne day can be split across more than one project or scope, for example 4 hours on drainage and 4 hours on bulk earthworks.',
    },
    {
      id: 'submitting-the-week-and-supervisor-sign-off',
      h2: 'Submitting the week and supervisor sign-off',
      body: "Timesheets are submitted as a full week.\n\n1. The employee taps Submit for approval and picks any admin or supervisor to send it to.\n2. It pops up on that person's dashboard as a sign-off request.\n3. They tap View PDF, check it, and sign off. They can also reject it and send it back with notes to be fixed.\n\nSupervisor sign-off is on by default in Settings > Organisations, so hours need a supervisor's sign-off before they go to payroll. Turn it off to send hours to payroll straight away. Clients can't sign off timesheets.",
      screenshot: {
        src: '/images/device/d-timesheets-list.webp',
        alt: 'CivDocs Timesheets list showing crew members, weekly hours and sign-off status',
        caption: 'CivDocs Timesheets list showing crew members, weekly hours and sign-off status',
        width: 1600,
        height: 1064,
        device: 'desktop',
      },
    },
    {
      id: 'where-signed-off-hours-go',
      h2: 'Where signed-off hours go',
      body: '| Destination | What happens |\n|---|---|\n| Payroll | Once signed off, the hours go through to Xero, MYOB or QuickBooks as a draft timesheet. See [payroll sync](/features/payroll). |\n| Project costs | The hours show in the [site diary](/features/site-diary), where the supervisor can edit them, and go onto the labour cost code for that project and project scope. See [job cost tracking](/civil-contractors/job-cost-tracking). |\n\nFor leave requests, which sit next to timesheets in the sidebar, see [timesheets and leave](/features/timesheets-and-leave).',
      screenshot: {
        src: '/images/device/m-timesheet-week.webp',
        alt: 'CivDocs weekly timesheet on a phone ready to submit for supervisor sign-off',
        caption: 'CivDocs weekly timesheet on a phone ready to submit for supervisor sign-off',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'timesheets-for-civil-contractors',
      h2: 'Timesheets for civil contractors',
      body: 'CivDocs is built for [civil contractors](/civil-contractors) whose crews work across projects and scopes. For a wider look at what to look for in a timesheet app, read [timesheet app for civil contractors](/blog/timesheet-app-civil-contractors).',
    },
  ],
  faqs: [
    {
      question: 'Can one day be split across more than one project or scope?',
      answer:
        'Yes. One day can be split across more than one project or scope, for example 4 hours on drainage and 4 hours on bulk earthworks.',
    },
    {
      question: 'How often are timesheets submitted?',
      answer:
        'Timesheets are submitted as a full week. The employee taps Submit for approval and picks any admin or supervisor to send it to.',
    },
    {
      question: 'What happens if a supervisor rejects a timesheet?',
      answer: 'The supervisor or admin can reject it and send it back with notes to be fixed.',
    },
    {
      question: 'Where do timesheet hours go after sign-off?',
      answer:
        'Once signed off, the hours go through to Xero, MYOB or QuickBooks as a draft timesheet, and they go onto the labour cost code for the project and project scope.',
    },
    {
      question: 'Is the project picked automatically?',
      answer:
        "If the employee is scheduled to a project, it's selected automatically when they log their hours.",
    },
  ],
  cta: {
    h2: 'Get a week of crew hours signed off and costed',
    body: "Start a 14 day free trial and have the crew log next week's hours against your project scopes. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
  relatedLinks: [
    {
      href: '/free-tools/templates/weekly-timesheet',
      title: 'Free weekly timesheet template',
      text: 'A blank weekly timesheet with hours for each day and blank allowance fields.',
    },
    {
      href: '/best/construction-payroll-software-australia',
      title: 'Best construction payroll software in Australia',
      text: 'Buyer guide comparing construction payroll software for Australian civil contractors.',
    },
  ],
};
