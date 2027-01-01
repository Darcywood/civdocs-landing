import type { ContentPageData } from '@/data/pages/types';

export const integrationsQuickbooksPayroll: ContentPageData = {
  slug: "payroll",
  route: "/integrations/quickbooks/payroll",
  title: "QuickBooks Payroll Timesheets: Site Hours into QuickBooks | CivDocs",
  description: "Connect CivDocs to QuickBooks payroll with an API key from the QuickBooks payroll side (Employment Hero). Signed-off site hours land in QuickBooks payroll as a draft timesheet.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Integrations", href: "/integrations" },
    { name: "QuickBooks", href: "/integrations/quickbooks" },
    { name: "Payroll" },
  ],
  h1: "Site hours into QuickBooks payroll",
  topAnswer: "CivDocs pushes site hours into QuickBooks payroll, and QuickBooks payroll is live. To connect, CivDocs uses an API key from the QuickBooks payroll side (Employment Hero). Hours come from the plant hire logbook or civil contractor timesheets, and once a supervisor signs off, they land in QuickBooks payroll as a draft timesheet for the office to check.",
  audience: "For Australian civil contractors and plant hire companies that run payroll in QuickBooks.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/pages/integrations.webp",
    alt: "CivDocs Integrations screen showing Xero connected, with Connection, Account Mappings, Payroll and Sync History toggles",
    caption: "The Integrations screen used to connect accounting and payroll.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "connecting-quickbooks-payroll",
      h2: "Connecting QuickBooks payroll",
      body: "QuickBooks payroll is live. To connect payroll, CivDocs uses an API key from the QuickBooks payroll side (Employment Hero) to sync CivDocs payroll with QuickBooks payroll.\n\nOnce connected, map each CivDocs employee to their payroll employee, and pick from the dropdown what each person gets paid, including overtime. See [CivDocs and QuickBooks](/integrations/quickbooks) for payroll, invoicing and clients together.",
      screenshot: {
        src: "/images/device/m-timesheet-week.webp",
        alt: "CivDocs weekly timesheet on a phone with the hours that sync to QuickBooks payroll",
        caption: "CivDocs weekly timesheet on a phone with the hours that sync to QuickBooks payroll",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "where-the-hours-come-from",
      h2: "Where the hours come from",
      body: "- **Plant hire view mode:** the [logbook](/features/logbook). Once the supervisor signs off, the hours are sent to payroll, and there's a setting to send hours through even without a sign-off.\n- **Civil contractor view mode:** Timesheets (My Shifts). The crew submits the week to any supervisor or admin, who checks the PDF and signs it off or sends it back with notes. Once signed off, the hours go through to payroll as a draft timesheet. See [timesheets and leave](/features/timesheets-and-leave) and [civil contractor timesheets](/civil-contractors/timesheets).",
    },
    {
      id: "sign-off-then-a-draft-timesheet-in-quickbooks",
      h2: "Sign-off, then a draft timesheet in QuickBooks",
      body: "Supervisor sign-off is on by default, so hours need a supervisor's sign-off before they go to payroll. Turn it off in Settings > Organisations to send hours to payroll straight away.\n\n| Step | What happens |\n|---|---|\n| 1. Connect | CivDocs syncs with QuickBooks payroll using an API key from the QuickBooks payroll side (Employment Hero) |\n| 2. Hours logged | Crew log hours in the logbook or timesheets |\n| 3. Sign-off | A supervisor or admin signs off |\n| 4. Office check | The hours land in QuickBooks payroll as a draft timesheet |\n\nSee [supervisor sign-off](/features/logbook/supervisor-sign-off).",
    },
    {
      id: "overtime-and-allowances",
      h2: "Overtime and allowances",
      body: "Set up overtime the way your company pays it, daily or weekly, with sliders for time and a half and double time. Allowances claimed in the logbook or timesheet go through to payroll with the hours. See [overtime rules](/features/payroll/overtime-rules), [allowances](/features/payroll/allowances) and [payroll sync from site hours](/features/payroll).",
    },
    {
      id: "if-the-sync-to-quickbooks-payroll-goes-wrong",
      h2: "If the sync to QuickBooks payroll goes wrong",
      body: "If anything goes wrong with the automatic sync, an admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.\n\nApproved leave isn't pushed into payroll as a leave request.",
      screenshot: {
        src: "/images/device/d-payroll-weekly.webp",
        alt: "CivDocs weekly timesheet showing signed-off hours ready to sync to QuickBooks payroll",
        caption: "CivDocs weekly timesheet showing signed-off hours ready to sync to QuickBooks payroll",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "other-payroll-connections",
      h2: "Other payroll connections",
      body: "See [site hours into Xero payroll](/integrations/xero/payroll) and [site hours into MYOB payroll](/integrations/myob/payroll).",
    },
  ],
  faqs: [
    {
      question: "Does CivDocs send site hours to QuickBooks payroll?",
      answer: "Yes. Whatever hours get put into CivDocs can be pushed into QuickBooks payroll, and QuickBooks payroll is live.",
    },
    {
      question: "How is CivDocs connected to QuickBooks payroll?",
      answer: "CivDocs uses an API key from the QuickBooks payroll side (Employment Hero) to sync CivDocs payroll with QuickBooks payroll.",
    },
    {
      question: "When do hours go to QuickBooks payroll?",
      answer: "Once the supervisor signs off. There's also a setting to send hours through even without a sign-off.",
    },
    {
      question: "Do hours land in QuickBooks payroll as a draft?",
      answer: "Yes. They land as a draft timesheet for the office to check.",
    },
    {
      question: "What if the automatic sync to QuickBooks payroll goes wrong?",
      answer: "An admin can open the employee's logbook in the logbook overview, scroll to the bottom and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.",
    },
    {
      question: "Is approved leave sent to QuickBooks payroll?",
      answer: "No. Approved leave isn't pushed into payroll as a leave request.",
    },
  ],
  cta: {
    h2: "Keep QuickBooks payroll and stop retyping site hours",
    body: "Start a 14 day free trial and send your first week of site hours to QuickBooks payroll. Or book a call and we'll walk you through the setup.",
  },
  relatedLinks: [
    {
      href: "/integrations/quickbooks/invoicing",
      title: "QuickBooks invoicing from dockets",
      text: "Push signed construction and plant hire dockets into QuickBooks draft invoices.",
    },
  ],
  dateModified: "2026-12-24",
};
