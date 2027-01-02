import type { ContentPageData } from '@/data/pages/types';

export const featuresPayroll: ContentPageData = {
  slug: "payroll",
  route: "/features/payroll",
  title: "Construction Payroll from Site Hours: Xero, MYOB and QuickBooks | CivDocs",
  description: "Signed-off hours from the CivDocs logbook and civil timesheets push into Xero, MYOB or QuickBooks payroll as a draft timesheet. Map employees, set pay rates and set overtime rules daily or weekly.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Payroll" },
  ],
  h1: "Payroll straight from the hours your crew logs on site",
  topAnswer: "CivDocs payroll takes the hours your crew logs on site, from the plant hire logbook or civil contractor timesheets, and pushes them into Xero, MYOB or QuickBooks payroll as a draft timesheet once a supervisor signs off. You map employees, set their pay rates and set up overtime the way your company pays it.",
  audience: "For Australian plant hire companies and civil contractors sending site hours into payroll.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-payroll-weekly.webp",
    alt: "CivDocs weekly timesheet showing hours by project and day, ready to sync to payroll",
    caption: "CivDocs weekly timesheet showing hours by project and day, ready to sync to payroll",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "no-more-typing-timesheets-into-payroll",
      h2: "No more typing timesheets into payroll",
      body: "CivDocs pushes the hours your crew logs on site into Xero, MYOB or QuickBooks payroll, so the office does not retype timesheets.\n\nBefore, the office collected paper timesheets and docket books, worked out overtime and allowances by hand, then typed it all into payroll. CivDocs removes the retyping. Whatever hours get put into CivDocs can be pushed into Xero, MYOB or QuickBooks payroll, and all three are live.",
      screenshot: {
        src: "/images/device/d-integrations.webp",
        alt: "CivDocs Integrations screen with payroll sync settings",
        caption: "CivDocs Integrations screen with payroll sync settings",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "where-the-hours-come-from",
      h2: "Where the hours come from",
      body: "Hours come from the plant hire logbook or civil contractor timesheets.\n\n- **Plant hire view mode:** the [logbook](/features/logbook). Tap Log hours, with no prestart needed for people who aren't on a machine. Operators on machines log hours after their prestart. Once the supervisor signs off, the hours are sent to payroll, and there's a setting to send hours through even without a sign-off.\n- **Civil contractor view mode:** Timesheets (My Shifts in the sidebar). The crew picks the project, logs their hours and allowances, and puts the hours against the project scope they worked on. They submit the week to any supervisor or admin, who checks the PDF on their dashboard and signs it off or sends it back with notes. Signed-off hours flow into payroll and project costs.",
    },
    {
      id: "connecting-payroll",
      h2: "Connecting payroll",
      body: "Payroll connects to Xero, QuickBooks and MYOB.\n\n- **Xero:** press Connect to Xero, then set up payroll.\n- **QuickBooks:** uses an API key from the QuickBooks payroll side (Employment Hero) to sync CivDocs payroll with QuickBooks payroll.\n- **MYOB:** payroll sync is live, the same as Xero and QuickBooks.\n\nSee [CivDocs integrations](/integrations) for everything that connects, and [CivDocs and Xero](/integrations/xero) for the Xero setup.",
      screenshot: {
        src: "/images/device/m-timesheet-week.webp",
        alt: "CivDocs weekly timesheet on a phone with each day's hours and the Submit week button",
        caption: "CivDocs weekly timesheet on a phone with each day's hours and the Submit week button",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "setup-employees-pay-rates-and-overtime",
      h2: "Setup: employees, pay rates and overtime",
      body: "**Employee mapping.** Once connected you see your full list of payroll employees. Map each CivDocs employee to their payroll employee, for example their Xero employee.\n\n**Pay rates.** Pick from the dropdown what each person gets paid, including overtime, and it's saved.\n\n**How your company pays overtime.** There are sliders for time and a half and double time. For example:\n\n| Rule | How it can be set |\n|---|---|\n| Daily | Normal time to 8 hours, time and a half from 8 to 10 hours, double time after 10 |\n| Weekly | Anything over 38 hours is time and a half up to 40, then anything over 40 is double time |\n\nSet it up however your company works.\n\nMore on [overtime rules, daily or weekly](/features/payroll/overtime-rules).",
    },
    {
      id: "rates-and-allowances",
      h2: "Rates and allowances",
      body: "Every rate is covered: overtime, public holidays, leave, RDOs, inclement weather, night shift and more. You can make your own custom rates in CivDocs.\n\nAllowances are set up in Settings: long-distance travel worked out automatically from the yard by distance threshold and rate per kilometre, employee fuel taken from or reimbursed through pay, standard meal, trip and site allowances, plus custom ones. Allowances also pull in from Xero. Crew claim them with Add allowance in the logbook or timesheet, and allowances can be charged back to chosen clients at your own rate, for example pay $40 and charge $50.\n\nMore on [allowances, travel kilometres and yard fuel](/features/payroll/allowances).",
    },
    {
      id: "sign-off-before-payroll",
      h2: "Sign-off before payroll",
      body: "Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. Turn it off in Settings > Organisations to send hours to payroll straight away. Clients can't sign off timesheets.\n\nOnce the supervisor or admin signs off, hours push into Xero, MYOB or QuickBooks. They land as a draft timesheet for the office to check. CivDocs writes once. If the admin changes it in Xero after that, Xero's version stays.",
    },
    {
      id: "when-something-needs-fixing",
      h2: "When something needs fixing",
      body: "Admins can open any employee's logbook from the logbook overview. If an employee put in the wrong hours, the admin changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again. If anything goes wrong with the automatic sync, the admin can scroll to the bottom on that employee and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.\n\nFor payroll staff who aren't using the payroll connection, an admin can generate a week or day overview PDF with one tap, showing where that employee was, what hours they did, what machines they were on and what attachments they used.",
    },
    {
      id: "leave",
      h2: "Leave",
      body: "Employees apply for leave in CivDocs from a calendar pop-up in My Leave, pick the type of leave and can attach a medical certificate for sick leave. The admin is notified automatically, and a supervisor or admin approves or declines it, with a reason if they decline. The employee is notified by email either way.\n\nApproved leave shows on their timesheet in CivDocs and blocks them out from being scheduled anywhere in Scheduling. It isn't pushed into Xero, MYOB or QuickBooks as a leave request, and leave balances aren't shown in CivDocs. Pending leave requests also show on the dashboard, where they can be approved without leaving the page.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"\n>\n> Ryan, Campbell Earthmoving",
    },
    {
      id: "payroll-for-plant-hire-and-civil-crews",
      h2: "Payroll for plant hire and civil crews",
      body: "Payroll works for [plant hire companies](/plant-hire) logging hours in the logbook and [civil contractors](/civil-contractors) using weekly timesheets. For a deeper look at payroll for civil crews, read [Xero payroll for civil contractors](/blog/xero-payroll-civil-contractors-australia-eba-rates-site-allowances-timesheets-2026) and [timesheet apps for civil contractors](/blog/timesheet-app-civil-contractors).",
    },
  ],
  faqs: [
    {
      question: "Which payroll systems does CivDocs sync with?",
      answer: "CivDocs pushes hours into Xero, MYOB or QuickBooks payroll, and all three are live. Hours land as a draft timesheet for the office to check.",
    },
    {
      question: "When do hours go to payroll?",
      answer: "Once the supervisor or admin signs off. Supervisor sign-off is on by default, and you can turn it off in Settings > Organisations to send hours to payroll straight away.",
    },
    {
      question: "Can we set up our own overtime rules?",
      answer: "Yes. There are sliders for time and a half and double time, set daily or weekly. For example, daily normal time to 8 hours, time and a half from 8 to 10 and double time after 10, or weekly time and a half over 38 hours and double time over 40.",
    },
    {
      question: "What happens if payroll changes the timesheet in Xero?",
      answer: "CivDocs writes once. If the admin changes the timesheet in Xero after that, Xero's version stays.",
    },
    {
      question: "Does approved leave go into payroll?",
      answer: "No. Approved leave shows on the employee's timesheet in CivDocs and blocks them from being scheduled, but it isn't pushed into Xero, MYOB or QuickBooks as a leave request, and leave balances aren't shown in CivDocs.",
    },
    {
      question: "Can allowances be charged back to the client?",
      answer: "Yes. Crew claim allowances in the logbook or timesheet, and allowances can be charged back to chosen clients at your own rate, for example pay $40 and charge $50.",
    },
  ],
  cta: {
    h2: "Hours from site straight into payroll",
    body: "Start a 14 day free trial and connect your payroll. Or book a call and we'll show you how sign-off, overtime and allowances work for your crew.",
  },
  relatedLinks: [
    {
      href: '/case-studies/campbell-earthmoving',
      title: 'Customer story',
      text: 'How Campbell Earthmoving cut admin from around 30 hours a week to 2.',
    },
    {
      href: '/best/construction-payroll-software-australia',
      title: 'Best construction payroll software in Australia',
      text: 'Buyer guide comparing construction payroll software for Australian civil contractors.',
    },
  ],
  dateModified: '2026-12-24',
};
