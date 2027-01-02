import type { ContentPageData } from '@/data/pages/types';

export const featuresTimesheetsAndLeaveLeaveRequests: ContentPageData = {
  slug: "leave-requests",
  route: "/features/timesheets-and-leave/leave-requests",
  title: "Construction Leave Request & Approval App | CivDocs",
  description: "Let civil and plant hire crews request annual or sick leave with medical certificates from their phone. Approved leave shows on timesheets and blocks clashes in Scheduling.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Timesheets and leave", href: "/features/timesheets-and-leave" },
    { name: "Leave Requests" },
  ],
  h1: "Construction leave requests and approvals linked straight to Scheduling",
  topAnswer: "CivDocs My Leave sits right under My Timesheets in the sidebar so crew members can request annual, sick or other leave from a calendar pop-up and attach a medical certificate for sick leave. Once an admin or supervisor approves it, the employee is notified by email, the leave appears on their CivDocs timesheet, and Scheduling automatically blocks them out with a clash warning.",
  audience: "For civil contractors and plant hire supervisors tired of leave requests coming in by text message and getting forgotten before next week's roster.",
  proof: {
    text: "Approved leave flows straight onto the employee's CivDocs timesheet and blocks them out in Scheduling so nobody accidentally rosters someone who is away.",
  },
  screenshot: {
    src: "/images/device/m-leave-request.webp",
    alt: "CivDocs My Leave on a phone with a leave request and dates selected",
    caption: "CivDocs My Leave on a phone with a leave request and dates selected",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "leave-by-text-message",
      h2: "Why leave requests by text message wreck Monday morning rosters",
      body: "When an operator texts a supervisor three weeks ahead asking for Friday off, the message gets buried. Monday comes around, the office schedules that operator onto a job with a 20-tonne excavator, and nobody realises they are on annual leave until the job is already short a person.\n\nMoving leave requests into **My Leave** keeps every request, medical certificate and approval in the same system your supervisors use to build the schedule.",
    },
    {
      id: "how-leave-works",
      h2: "How requesting, approving and scheduling leave works",
      body: "| Step | What happens in CivDocs |\n|---|---|\n| Requesting leave | Under **My Leave** (below My Timesheets), the employee opens the calendar pop-up, picks the dates and leave type (annual, sick or other) and attaches a medical certificate if it is sick leave |\n| Admin notification | As soon as the request is submitted, the admin is notified automatically |\n| Approval or decline | A supervisor or admin approves or declines the request, with an optional reason if declined. The employee is notified by email either way |\n| Timesheet update | Approved leave appears on the employee's timesheet inside CivDocs |\n| Scheduling block | Approved leave blocks that person out in [Scheduling](/features/scheduling) and triggers a [clash warning](/features/scheduling/clash-warnings) if anyone tries to roster them |",
      screenshot: {
        src: "/images/pages/wave2-scheduling.webp",
        alt: "CivDocs Scheduling dispatch board showing crew allocations and leave clash warnings",
        caption: "Approved leave automatically blocks the worker out in Scheduling so you never roster someone who is away.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "what-leave-does-and-doesnt-sync",
      h2: "What to know about Xero, MYOB, QuickBooks and leave balances",
      body: "We keep expectations clear on what My Leave does and does not sync to accounting software:\n\n- **Does not push as a leave request:** Approved leave stays in CivDocs for timesheets and scheduling. It does not push into Xero, MYOB or QuickBooks as a leave request.\n- **Leave balances are not shown in CivDocs:** Accrued leave balances remain in your payroll software (Xero, MYOB or QuickBooks), while CivDocs handles the day-to-day site request, medical certificate, supervisor approval, timesheet visibility and scheduling block.\n\nSee how leave ties into [Timesheets and Leave](/features/timesheets-and-leave) and [Scheduling clash warnings](/features/scheduling/clash-warnings).",
    },
  ],
  faqs: [
    {
      question: "Can crew members attach a medical certificate when requesting sick leave?",
      answer: "Yes. When selecting sick leave in My Leave, the employee can attach a photo or file of their medical certificate straight to the request.",
    },
    {
      question: "What happens when a supervisor declines a leave request?",
      answer: "The supervisor or admin can enter a reason when declining, and the employee is notified by email either way (approved or declined).",
    },
    {
      question: "Does approved leave push into Xero, MYOB or QuickBooks automatically?",
      answer: "No. Approved leave shows on the employee's timesheet in CivDocs and blocks them out in Scheduling, but it does not push into Xero, MYOB or QuickBooks as a leave request.",
    },
    {
      question: "Can employees see their accrued leave balance in CivDocs?",
      answer: "No. Leave balances are not displayed in CivDocs; they remain managed in your payroll software.",
    },
  ],
  cta: {
    h2: "Keep leave requests out of text messages and inside your roster",
    body: "Start a free trial or book a walkthrough to see My Leave connected straight to CivDocs Timesheets and Scheduling.",
  },
  relatedLinks: [
    {
      href: "/features/timesheets-and-leave",
      title: "Timesheets and leave hub",
      text: "Digital timesheets, supervisor sign-off and leave requests for civil crews.",
    },
    {
      href: "/features/scheduling/clash-warnings",
      title: "Scheduling clash warnings",
      text: "Automatic alerts when someone is on approved leave or double-booked.",
    },
    {
      href: "/features/scheduling",
      title: "Scheduling hub",
      text: "Drag-and-drop dispatch board with SMS job pins for crews and plant.",
    },
    {
      href: "/features/payroll",
      title: "Payroll",
      text: "How signed-off hours flow to Xero, MYOB and QuickBooks payroll.",
    },
    {
      href: "/civil-contractors/crew-scheduling-software",
      title: "Construction crew scheduling software",
      text: "Roster civil crews, operators, machines, trucks and subbies onto jobs.",
    },
  ],
  dateModified: "2026-12-26",
};
