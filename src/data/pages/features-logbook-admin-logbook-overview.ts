import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookAdminLogbookOverview: ContentPageData = {
  slug: "admin-logbook-overview",
  route: "/features/logbook/admin-logbook-overview",
  title: "Plant Hire Admin Logbook: Every Employee's Logbook in One View | CivDocs",
  description: "The CivDocs logbook overview lets admins open any employee's logbook, fix wrong hours, spot days with no data or no supervisor sign-off, sync hours to payroll and make a week or day overview PDF.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Logbook", href: "/features/logbook" },
    { name: "Admin logbook overview" },
  ],
  h1: "Admin logbook overview: see and fix every employee's logbook",
  topAnswer: "The CivDocs logbook overview is for admins only. It lets an admin open any employee's logbook, see exactly what they've been doing, fix mistakes such as wrong hours, and send the supervisor sign-off again. It flags days with no data and days waiting on sign-off, and makes a week or day overview PDF.",
  audience: "For office admins and owners at plant hire companies who need to see who worked where and when.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-logbook-admin.webp",
    alt: "CivDocs admin logbook overview showing an employee's week, hours and days flagged for attention",
    caption: "CivDocs admin logbook overview showing an employee's week, hours and days flagged for attention",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "chasing-photos-of-paper-docket-books",
      h2: "Chasing photos of paper docket books",
      body: "Before this, admins couldn't see anyone's logbook because it was in a paper book. They couldn't work out what was going on on site day to day, who worked where and when, or what happened.\n\nAdmins have access to every logbook at all times in CivDocs. Instead of chasing a photo of a docket book, they open the app and see what's been going on that week in two seconds. The hours start in each employee's [logbook](/features/logbook).",
    },
    {
      id: "who-can-use-the-logbook-overview",
      h2: "Who can use the logbook overview",
      body: "The logbook overview is for admins only. Supervisors and employees can't access it. Every employee has their own logbook where they log their hours, and the overview lets an admin go into any employee's logbook they want.",
    },
    {
      id: "flags-that-show-what-needs-attention",
      h2: "Flags that show what needs attention",
      body: "| Flag | What it means | What the admin can do |\n|---|---|---|\n| No data | An employee hasn't created anything for a day. A big red flag says there's no data created that day | Create it if they need to |\n| No supervisor sign-off | The day is still waiting on sign-off | Send the supervisor sign-off off by SMS or email from there |\n\nMore on how sign-off works in [supervisor sign-off by SMS or email](/features/logbook/supervisor-sign-off).",
    },
    {
      id: "fixing-an-employees-logbook",
      h2: "Fixing an employee's logbook",
      body: "In an employee's logbook the admin sees exactly what that employee has been doing, the same as the logbook view. They can make changes, do prestarts and do day dockets.\n\nFor example, an employee put in the wrong hours. The admin goes in, changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again.",
    },
    {
      id: "syncing-hours-to-payroll",
      h2: "Syncing hours to payroll",
      body: "When employees do their logbooks, the hours sync through to payroll automatically once the supervisor signs off. If anything goes wrong, the admin can scroll to the bottom on that employee and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB. See [payroll](/features/payroll) for how hours reach payroll.",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs operator logbook on a phone as the admin sees it when checking a day",
        caption: "CivDocs operator logbook on a phone as the admin sees it when checking a day",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "week-or-day-overview-pdf",
      h2: "Week or day overview PDF",
      body: "One tap makes a PDF showing where that employee was for the week (or day), what hours they did, what machines they were on, what attachments they used, and the rest.\n\nIt's handy for people doing payroll who aren't using the CivDocs Xero integration, so they can see what was going on.",
    },
    {
      id: "admin-logbooks-for-plant-hire-offices",
      h2: "Admin logbooks for plant hire offices",
      body: "The logbook overview is part of how [plant hire companies](/plant-hire) keep the office on top of the day. On sites with many machines, [master day dockets](/features/logbook/master-day-dockets) let the admin create one docket for the whole site.",
    },
  ],
  faqs: [
    {
      question: "Who can see the logbook overview in CivDocs?",
      answer: "Admins only. Supervisors and employees can't access it. The overview lets an admin go into any employee's logbook they want.",
    },
    {
      question: "What if an employee hasn't logged anything for a day?",
      answer: "A big red flag says there's no data created that day. The admin can create it if they need to.",
    },
    {
      question: "Can an admin fix wrong hours in an employee's logbook?",
      answer: "Yes. The admin goes in, changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again.",
    },
    {
      question: "Can admins send the supervisor sign-off from the logbook overview?",
      answer: "Yes. Days still waiting on sign-off are flagged, and the admin can send the supervisor sign-off off by SMS or email from there.",
    },
    {
      question: "Which payroll systems can the admin sync hours to?",
      answer: "Xero, QuickBooks and MYOB. Hours sync through automatically once the supervisor signs off, and if anything goes wrong the admin can click the sync button at the bottom of that employee's logbook.",
    },
    {
      question: "What does the week overview PDF show?",
      answer: "Where that employee was for the week (or day), what hours they did, what machines they were on, what attachments they used, and the rest.",
    },
  ],
  cta: {
    h2: "See every logbook without chasing dockets",
    body: "Start a 14 day free trial and give your office admin access to every employee's logbook. Or book a call and we'll show you the logbook overview.",
  },
  dateModified: '2026-12-24',
};
