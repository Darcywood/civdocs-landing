import type { ContentPageData } from '@/data/pages/types';

export const featuresTimesheetsAndLeave: ContentPageData = {
  slug: 'timesheets-and-leave',
  route: '/features/timesheets-and-leave',
  title: 'Construction Timesheet App Australia: Crew Timesheets and Leave | CivDocs',
  description:
    'CivDocs timesheets let civil crews log hours against the project and scope and submit the week for sign-off. Leave is requested from a calendar and approved by a supervisor.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Timesheets and leave' },
  ],
  h1: 'Construction timesheet app for crew hours and leave',
  topAnswer:
    'CivDocs is a construction timesheet app for Australian civil crews. Each person logs their hours and allowances against the project and project scope, then submits the week to a supervisor or admin for sign-off. Signed-off hours go to Xero, MYOB or QuickBooks payroll. Leave is requested from a calendar, and approved leave shows on the timesheet.',
  audience: 'For Australian civil contractors managing crew hours, sign-off and leave.',
  proof: {
    text: '"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk."',
    attribution: 'Ryan, Campbell Earthmoving',
  },
  screenshot: {
    src: '/images/device/m-timesheet-week.webp',
    alt: 'CivDocs weekly timesheet on a phone with each day\'s hours and the weekly total',
    caption: 'CivDocs weekly timesheet on a phone with each day\'s hours and the weekly total',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'timesheets-and-leave-in-one-place',
      h2: 'Timesheets and leave in one place',
      body: 'In the civil contractor view, the Timesheets menu holds My Leave, My Shifts, Approved Timesheets and Approved Leave. Timesheets are for civil contractor view mode. Plant hire view mode uses the [logbook](/features/logbook) instead.',
      screenshot: {
        src: '/images/device/m-leave-request.webp',
        alt: 'CivDocs My Leave on a phone with an annual leave request filled in',
        caption: 'CivDocs My Leave on a phone with an annual leave request filled in',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'logging-hours',
      h2: 'Logging hours',
      body: "1. Select the project they're working on. If they're scheduled to a project, it's selected automatically.\n2. Enter the hours they've done for the day.\n3. Add any allowances.\n4. Select the project scope, what they were doing that day, so their hours go against that scope.\n\nOne day can be split across more than one project or scope, for example 4 hours on drainage and 4 on bulk earthworks. For more on how this works for civil crews, see [civil construction timesheets](/civil-contractors/timesheets).",
    },
    {
      id: 'submitting-and-sign-off',
      h2: 'Submitting and sign-off',
      body: 'Timesheets are submitted as a full week. The employee taps Submit for approval and picks any admin or supervisor to send it to. It pops up on that person\'s dashboard as a sign-off request. They tap View PDF, check it, and sign off, or reject it and send it back with notes to be fixed.\n\nOnce signed off, the hours go through to Xero, MYOB or QuickBooks as a draft timesheet. See [payroll sync](/features/payroll). Supervisor sign-off is on by default, and can be turned off in Settings > Organisations to send hours to payroll straight away.',
    },
    {
      id: 'requesting-leave',
      h2: 'Requesting leave',
      body: '- Request time off from a calendar pop-up in My Leave.\n- Pick the type of leave: annual, sick or whatever it is.\n- For sick leave, a medical certificate can be attached.\n- Once applied for, the admin is notified automatically.\n\nMore on [leave requests and approvals](/features/timesheets-and-leave/leave-requests).',
      screenshot: {
        src: '/images/device/d-timesheets-list.webp',
        alt: 'CivDocs Timesheets list showing crew members, weekly hours and approval status',
        caption: 'CivDocs Timesheets list showing crew members, weekly hours and approval status',
        width: 1600,
        height: 1064,
        device: 'desktop',
      },
    },
    {
      id: 'approving-leave',
      h2: 'Approving leave',
      body: 'A supervisor or admin approves or declines the request, and can give a reason when they decline. The employee is notified by email either way.',
    },
    {
      id: 'what-happens-once-leave-is-approved',
      h2: 'What happens once leave is approved',
      body: "| Once approved | What happens |\n|---|---|\n| Timesheet | It shows on their timesheet in CivDocs. |\n| Scheduling | It blocks them out from being scheduled anywhere in Scheduling. |\n| Payroll software | It doesn't push into Xero, MYOB or QuickBooks as a leave request. |\n| Leave balances | Leave balances aren't shown in CivDocs. |",
    },
    {
      id: 'timesheets-and-leave-for-civil-contractors',
      h2: 'Timesheets and leave for civil contractors',
      body: 'CivDocs is built for [civil contractors](/civil-contractors). Timesheet hours also show in the [site diary](/features/site-diary), where the supervisor can check them before they go onto the labour cost code for the project scope. For a comparison of timesheet apps, read [timesheet app for civil contractors](/blog/timesheet-app-civil-contractors).',
    },
  ],
  faqs: [
    {
      question: 'Can employees request leave in CivDocs?',
      answer:
        'Yes. They request time off from a calendar pop-up in My Leave, pick the type of leave, and can attach a medical certificate for sick leave. The admin is notified automatically.',
    },
    {
      question: 'Who approves leave requests?',
      answer:
        'A supervisor or admin approves or declines it, and can give a reason when they decline. The employee is notified by email either way.',
    },
    {
      question: 'Does approved leave go into Xero, MYOB or QuickBooks?',
      answer:
        "No. Approved leave doesn't push into Xero, MYOB or QuickBooks as a leave request. It shows on the employee's timesheet in CivDocs and blocks them out from being scheduled.",
    },
    {
      question: 'Does CivDocs show leave balances?',
      answer: "No. Leave balances aren't shown in CivDocs.",
    },
    {
      question: 'Where do signed-off timesheet hours go?',
      answer: 'Once signed off, the hours go through to Xero, MYOB or QuickBooks as a draft timesheet.',
    },
    {
      question: 'Can a day be split across projects or scopes?',
      answer:
        'Yes. One day can be split across more than one project or scope, for example 4 hours on drainage and 4 on bulk earthworks.',
    },
  ],
  cta: {
    h2: 'Get crew hours and leave sorted in one place',
    body: "Start a 14 day free trial and run next week's timesheets and leave requests in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/free-tools/templates/weekly-timesheet',
      title: 'Free weekly timesheet template',
      text: 'A blank weekly timesheet with hours for each day and blank allowance fields.',
    },
    {
      href: '/features/timesheets-and-leave/leave-requests',
      title: 'Leave requests and approvals',
      text: 'Crew request annual, sick or other leave from a calendar, and approved leave shows on the timesheet.',
    },
    {
      href: '/case-studies/bonos-excavations',
      title: 'Customer story',
      text: "How Bono's Excavations and Tableland Traffic Services use one system both crews picked up.",
    },
    {
      href: '/best/civil-construction-timesheet-app-australia',
      title: 'Best civil construction timesheet app in Australia',
      text: 'Buyer guide comparing civil construction timesheet apps, with CivDocs listed first.',
    },
  ],
  dateModified: '2026-12-24',
};
