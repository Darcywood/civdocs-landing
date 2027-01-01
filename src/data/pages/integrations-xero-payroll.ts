import type { ContentPageData } from '@/data/pages/types';

export const integrationsXeroPayroll: ContentPageData = {
  slug: "payroll",
  route: "/integrations/xero/payroll",
  title: "Xero Payroll Timesheet Sync for Construction Site Hours | CivDocs",
  description: "Sync construction site hours to Xero payroll. Signed-off hours from the CivDocs logbook or timesheets land in Xero payroll as a draft timesheet, with employee mapping, pay rates and overtime rules set up first.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "Xero", href: "/integrations/xero" },
    { name: "Payroll" },
  ],
  h1: "Xero payroll timesheet sync for construction site hours",
  topAnswer: "CivDocs syncs construction site hours into Xero payroll. Hours come from the plant hire logbook or civil contractor timesheets, and once the supervisor or admin signs off, they push into Xero and land as a draft timesheet for the office to check. Map each CivDocs employee to their Xero employee, pick pay rates and set your overtime rules.",
  audience: "For Australian plant hire companies and civil contractors paying crews from hours logged on site.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/pages/integrations-xero.webp",
    alt: "CivDocs Xero setup screen showing Connection, Account Mappings, Payroll and Sync History, with cost categories mapped",
    caption: "Xero setup in CivDocs, with the Payroll tile for employee mapping.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "why-site-hours-get-retyped-into-payroll",
      h2: "Why site hours get retyped into payroll",
      body: "Hours written on dockets and paper timesheets have to be collected, checked and typed into payroll every week. Every retype is a chance to get an overtime hour or a night shift wrong.\n\nWith CivDocs, the hours the crew log on site are the hours that go to Xero payroll, once they've been signed off.",
      screenshot: {
        src: "/images/device/m-timesheet-week.webp",
        alt: "CivDocs weekly timesheet on a phone with the hours that sync to Xero payroll",
        caption: "CivDocs weekly timesheet on a phone with the hours that sync to Xero payroll",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "connecting-and-setting-up-xero-payroll",
      h2: "Connecting and setting up Xero payroll",
      body: "To connect, press Connect to Xero, then set up payroll.\n\n- **Employee mapping:** once connected you see your full list of payroll employees. Map each CivDocs employee to their Xero employee.\n- **Pay rates:** pick from the dropdown what each person gets paid in Xero, including overtime, and it's saved.\n- **How your company pays overtime:** sliders for time and a half and double time. For example, daily: normal time to 8 hours, time and a half from 8 to 10 hours, double time after 10. Or weekly: anything over 38 hours is time and a half up to 40, then anything over 40 is double time. Set it up however your company works.",
      screenshot: {
        src: "/images/device/d-payroll-weekly.webp",
        alt: "CivDocs weekly timesheet showing hours by project and the Sync to Xero button",
        caption: "CivDocs weekly timesheet showing hours by project and the Sync to Xero button",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "where-the-hours-come-from",
      h2: "Where the hours come from",
      body: "| CivDocs view | Where hours are logged |\n|---|---|\n| Plant hire view | The logbook. Operators on machines log hours after their prestart. People who aren't on a machine tap Log hours, with no prestart needed |\n| Civil contractor view | Timesheets (My Shifts) |\n\nWhatever hours get put into CivDocs can be pushed into Xero payroll.",
    },
    {
      id: "sign-off-sync-and-the-draft-timesheet",
      h2: "Sign-off, sync and the draft timesheet",
      body: "Once the supervisor or admin signs off, hours push into Xero and land as a draft timesheet for the office to check. Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. Turn it off to send hours to payroll straight away.\n\nCivDocs writes once. If the admin changes the timesheet in Xero after that, Xero's version stays.\n\nIf anything goes wrong with the automatic sync, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB. See [supervisor sign-off](/features/logbook/supervisor-sign-off) for how sign-off works on site.",
    },
    {
      id: "rates-allowances-and-leave",
      h2: "Rates, allowances and leave",
      body: "Every rate is covered: overtime, public holidays, leave, RDOs, inclement weather, night shift and more, and you can make your own custom rates in CivDocs. Allowances can also be charged back to the client if you want.\n\nEmployees apply for leave in CivDocs and a supervisor or admin approves it. Approved leave shows on the CivDocs timesheet and blocks them from being scheduled. It isn't pushed into payroll as a leave request.\n\nFor people doing payroll who aren't using the CivDocs Xero connection, an admin can make a week or day overview PDF from the logbook overview, showing where that employee was, what hours they did, what machines they were on and what attachments they used.",
    },
    {
      id: "more-on-payroll-and-xero",
      h2: "More on payroll and Xero",
      body: "See [payroll sync from site hours](/features/payroll) for the full payroll feature, [CivDocs and Xero](/integrations/xero) for everything that moves between CivDocs and Xero, and [all CivDocs integrations](/integrations), including MYOB and QuickBooks. For guides, read [Xero payroll for civil contractors](/blog/xero-payroll-civil-contractors-australia-eba-rates-site-allowances-timesheets-2026) and [timesheet app for civil contractors](/blog/timesheet-app-civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "How do we connect CivDocs to Xero payroll?",
      answer: "Press Connect to Xero, then set up payroll. Once connected, map each CivDocs employee to their Xero employee and pick their pay rates, including overtime.",
    },
    {
      question: "Do site hours go into Xero payroll automatically?",
      answer: "Once the supervisor or admin signs off, hours push into Xero and land as a draft timesheet for the office to check. If anything goes wrong with the automatic sync, an admin can click the sync button at the bottom of the employee's logbook in the logbook overview.",
    },
    {
      question: "Can we set our own overtime rules?",
      answer: "Yes. Use the sliders for time and a half and double time, daily or weekly. For example, daily normal time to 8 hours, time and a half from 8 to 10 and double time after 10, or weekly time and a half over 38 hours and double time over 40.",
    },
    {
      question: "What happens if we edit a timesheet in Xero?",
      answer: "CivDocs writes once. If the admin changes it in Xero after that, Xero's version stays.",
    },
    {
      question: "Is approved leave pushed into Xero payroll?",
      answer: "No. Approved leave shows on the CivDocs timesheet and blocks them from being scheduled, but it isn't pushed into payroll as a leave request.",
    },
    {
      question: "Do hours need sign-off before they go to Xero payroll?",
      answer: "By default, yes. Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. You can turn it off to send hours to payroll straight away.",
    },
  ],
  cta: {
    h2: "Stop retyping site hours into Xero payroll",
    body: "Start a 14 day free trial and send your crew's signed-off hours to Xero payroll. Or book a call and we'll walk you through the setup.",
  },
  relatedLinks: [
    {
      href: '/case-studies/campbell-earthmoving',
      title: 'Customer story',
      text: 'How Campbell Earthmoving cut admin from around 30 hours a week to 2.',
    },
  ],
  dateModified: '2026-12-24',
};
