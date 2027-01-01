import type { ContentPageData } from '@/data/pages/types';

export const integrationsMyobPayroll: ContentPageData = {
  slug: "payroll",
  route: "/integrations/myob/payroll",
  title: "MYOB Payroll Timesheets for Construction: Site Hours to MYOB | CivDocs",
  description: "Signed-off hours from the CivDocs logbook and civil timesheets push into MYOB payroll as a draft timesheet. If the automatic sync fails, an admin can push the hours through from the logbook overview.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "MYOB", href: "/integrations/myob" },
    { name: "Payroll" },
  ],
  h1: "Site hours into MYOB payroll for construction crews",
  topAnswer: "CivDocs pushes the hours your crew logs on site into MYOB payroll, and MYOB payroll is live. Hours come from the plant hire logbook or civil contractor timesheets. Once a supervisor or admin signs off, they push into MYOB payroll and land as a draft timesheet for the office to check.",
  audience: "For Australian civil contractors, plant hire companies and quarries that run payroll in MYOB.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-payroll-weekly.webp",
    alt: "CivDocs weekly timesheet showing signed-off hours ready to sync to MYOB payroll",
    caption: "CivDocs weekly timesheet showing signed-off hours ready to sync to MYOB payroll",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "no-more-typing-site-hours-into-myob",
      h2: "No more typing site hours into MYOB",
      body: "Before, the office collected paper timesheets and docket books, worked out overtime and allowances by hand, then typed it all into payroll. Whatever hours get put into CivDocs can be pushed into MYOB payroll, so the office doesn't retype them. See [CivDocs and MYOB](/integrations/myob) for invoicing, clients and payroll together.",
    },
    {
      id: "where-the-hours-come-from",
      h2: "Where the hours come from",
      body: "- **Plant hire view mode:** the [logbook](/features/logbook). Tap Log hours, with no prestart needed for people who aren't on a machine. Operators on machines log hours after their prestart.\n- **Civil contractor view mode:** Timesheets (My Shifts in the sidebar). The crew picks the project, logs their hours and allowances, and submits the week to any supervisor or admin, who checks the PDF and signs it off or sends it back with notes. See [timesheets and leave](/features/timesheets-and-leave) and [civil contractor timesheets](/civil-contractors/timesheets).",
    },
    {
      id: "sign-off-then-a-draft-timesheet-in-myob",
      h2: "Sign-off, then a draft timesheet in MYOB",
      body: "Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. Turn it off in Settings > Organisations to send hours to payroll straight away.\n\n| Step | What happens |\n|---|---|\n| 1. Hours logged | Crew log hours in the logbook or timesheets |\n| 2. Sign-off | A supervisor or admin signs off |\n| 3. Push to MYOB payroll | Signed-off hours push into MYOB payroll |\n| 4. Office check | They land as a draft timesheet for the office to check |\n\nSee [supervisor sign-off](/features/logbook/supervisor-sign-off).",
    },
    {
      id: "overtime-rates-and-allowances",
      h2: "Overtime, rates and allowances",
      body: "Payroll setup has sliders for time and a half and double time, set daily or weekly, however your company works. Every rate is covered, including public holidays, leave, RDOs, inclement weather and night shift, and allowances go through to payroll with the hours. See [overtime rules](/features/payroll/overtime-rules), [allowances](/features/payroll/allowances) and [payroll sync from site hours](/features/payroll).",
      screenshot: {
        src: "/images/device/d-myob-settings.webp",
        alt: "CivDocs MYOB setup screen showing payroll sync settings",
        caption: "CivDocs MYOB setup screen showing payroll sync settings",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "if-the-sync-to-myob-payroll-goes-wrong",
      h2: "If the sync to MYOB payroll goes wrong",
      body: "When employees do their logbooks, the hours sync through to payroll automatically once the supervisor signs off. If anything goes wrong, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.\n\nFor payroll staff who aren't using the payroll connection, an admin can generate a week or day overview PDF with one tap, showing where that employee was, what hours they did and what machines they were on.",
      screenshot: {
        src: "/images/device/m-timesheet-week.webp",
        alt: "CivDocs weekly timesheet on a phone with the hours that sync to MYOB payroll",
        caption: "CivDocs weekly timesheet on a phone with the hours that sync to MYOB payroll",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "leave-and-other-payroll-connections",
      h2: "Leave and other payroll connections",
      body: "Approved leave shows on the employee's timesheet in CivDocs and blocks them from being scheduled. It isn't pushed into payroll as a leave request.\n\nOther payroll connections: [site hours into Xero payroll](/integrations/xero/payroll) and [site hours into QuickBooks payroll](/integrations/quickbooks/payroll).",
    },
  ],
  faqs: [
    {
      question: "Does CivDocs send site hours to MYOB payroll?",
      answer: "Yes. Whatever hours get put into CivDocs can be pushed into MYOB payroll, and MYOB payroll is live.",
    },
    {
      question: "When do hours go to MYOB payroll?",
      answer: "Once the supervisor or admin signs off. Supervisor sign-off is on by default, and you can turn it off in Settings > Organisations to send hours to payroll straight away.",
    },
    {
      question: "Do hours land in MYOB payroll as a draft?",
      answer: "Yes. They land as a draft timesheet for the office to check.",
    },
    {
      question: "What if the automatic sync to MYOB payroll goes wrong?",
      answer: "An admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.",
    },
    {
      question: "Do logbook hours and timesheet hours both go to MYOB payroll?",
      answer: "Yes. Hours come from the plant hire logbook or civil contractor timesheets, and signed-off hours flow into payroll.",
    },
    {
      question: "Is approved leave sent to MYOB payroll?",
      answer: "No. Approved leave shows on the employee's timesheet in CivDocs and blocks them from being scheduled, but it isn't pushed into payroll as a leave request.",
    },
  ],
  cta: {
    h2: "Keep MYOB payroll and stop retyping site hours",
    body: "Start a 14 day free trial and send your first week of site hours to MYOB payroll. Or book a call and we'll walk you through the setup.",
  },
  relatedLinks: [
    {
      href: "/integrations/myob/invoicing",
      title: "MYOB invoicing from dockets",
      text: "Push signed civil and plant hire dockets into MYOB draft invoices.",
    },
  ],
  dateModified: "2026-12-24",
};
