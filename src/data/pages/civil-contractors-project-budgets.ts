import type { ContentPageData } from '@/data/pages/types';

export const civilContractorsProjectBudgets: ContentPageData = {
  slug: "project-budgets",
  route: "/civil-contractors/project-budgets",
  title: "Construction Budget Tracking Software: On Target, Running Hot, Over Budget | CivDocs",
  description: "CivDocs is construction budget tracking software for civil contractors. Every project is shown as on target, running hot or over budget, with bars for budget spent against work complete.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Civil contractors", href: "/civil-contractors" },
    { name: "Project budgets" },
  ],
  h1: "Construction budget tracking software for civil contractors",
  topAnswer: "CivDocs is construction budget tracking software for civil contractors. On the dashboard, every project is shown as on target, running hot (spend ahead of progress) or over budget, with two bars for budget spent against work complete. Totals across all jobs show what's over budget, running hot and not yet claimed.",
  audience: "For civil contractor owners and project managers who want to catch overspend while there's still time to fix it.",
  proof: {
    text: "\"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.\"",
    attribution: "Riley, RMF Concreting",
  },
  screenshot: {
    src: "/images/device/d-dashboard-budgets.webp",
    alt: "CivDocs dashboard showing each project as on target, running hot or over budget",
    caption: "CivDocs dashboard showing each project as on target, running hot or over budget",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "finding-out-a-job-lost-money-when-its-finished",
      h2: "Finding out a job lost money when it's finished",
      body: "Owners were pulling different spreadsheets from all over their computer, and out of their head, to work out what was going on. By the time the numbers were pulled together, a project could already be well over.\n\nThe dashboard gives an overview of everything happening across the jobs and the company at a glance, so overspend shows up while there's still time to fix it, not at the end of the job.",
    },
    {
      id: "on-target-running-hot-or-over-budget",
      h2: "On target, running hot or over budget",
      body: "Budget tracking on the dashboard shows every project as on target, running hot (spend ahead of progress) or over budget. Each one has two bars, budget spent against work complete, so you can rein in spending before it gets out of hand.\n\n| Status | What it means |\n|---|---|\n| On target | Spend is in line with progress |\n| Running hot | Spend is ahead of progress |\n| Over budget | The project has gone over budget |\n\nThe dashboard also shows totals across all jobs for over budget, running hot and not yet claimed. It runs month to date, with all figures ex GST.",
    },
    {
      id: "where-the-costs-come-from",
      h2: "Where the costs come from",
      body: "The budget is checked against what's logged on site. On civil contractor projects, the site diary is where the supervisor brings everything together for the project costs:\n\n- **Prestarts:** hours are assigned to the project automatically when the employee selects the project and project scope.\n- **Timesheets:** hours pop up in the site diary and go onto the labour cost code for that project and project scope.\n- **Dockets:** uploaded against the project and project scope.\n- **Truck loads:** each load lands on the project scope as a cost, especially when the docket is attached.\n\nSee [civil contractor job cost tracking](/civil-contractors/job-cost-tracking) and the [site diary](/features/site-diary) for how those costs are captured.",
    },
    {
      id: "claims-invoices-and-budgets-on-one-screen",
      h2: "Claims, invoices and budgets on one screen",
      body: "The dashboard also shows what's ready to claim and what's ready to invoice.\n\n- **Ready to claim:** progress claims across all your projects, showing work done but not yet claimed, per project, with a one-click Claim button. It also tracks the amount claimed, retention and variations.\n- **Ready to invoice:** every job that's been worked but isn't on an invoice yet, with the total, the number of jobs, and the age of the oldest unbilled work.\n- **Forecast to claim and revenue:** what you're on track to claim next month, plus a 1, 3 or 6 month revenue forecast.\n\nYou can take action straight from the dashboard, such as creating an invoice, without leaving the page. More on unbilled work is on [ready to claim and invoice](/features/dashboard/ready-to-claim-and-invoice), and hourly work on projects is covered in [invoicing hourly work from a project](/civil-contractors/hourly-work-invoicing).",
      screenshot: {
        src: "/images/device/m-site-diary-day.webp",
        alt: "CivDocs site diary on a phone where the day's plant, labour and materials are recorded against the project",
        caption: "CivDocs site diary on a phone where the day's plant, labour and materials are recorded against the project",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "who-sees-the-dashboard",
      h2: "Who sees the dashboard",
      body: "There's a different dashboard for each role. Employees see the last three machines they've prestarted and whether they need to fill in their logbook. Supervisors are focused on the project they're assigned to, and can add materials, plant and costs straight from their dashboard. Admins see all the metrics, including budget tracking.\n\nThe civil contractor view is a project overview, so you can see which projects are doing well. Cards on the dashboard can't be rearranged or hidden.\n\nBudget tracking is one part of [CivDocs for civil contractors](/civil-contractors) and the [CivDocs dashboard](/features/dashboard).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs track project budgets?",
      answer: "On the dashboard, every project is shown as on target, running hot (spend ahead of progress) or over budget. Each one has two bars, budget spent against work complete.",
    },
    {
      question: "What does running hot mean?",
      answer: "Running hot means spend is ahead of progress on that project. It's a warning to rein in spending before it gets out of hand.",
    },
    {
      question: "Can I see totals across all my jobs?",
      answer: "Yes. The dashboard shows totals across all jobs for over budget, running hot and not yet claimed.",
    },
    {
      question: "Where do the project costs come from?",
      answer: "From what's logged on site. Prestarts, timesheets, dockets and truck loads are recorded against the project and project scope, and the site diary is where the supervisor brings them together for the project costs.",
    },
    {
      question: "Are dashboard figures GST inclusive?",
      answer: "No. The dashboard runs month to date, with all figures ex GST.",
    },
    {
      question: "Who can see budget tracking?",
      answer: "Admins see all the dashboard metrics, including budget tracking. Supervisors are focused on the project they're assigned to, and employees see a much simpler dashboard.",
    },
  ],
  cta: {
    h2: "Catch overspend while there's still time to fix it",
    body: "Start a 14 day free trial and see your projects as on target, running hot or over budget. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/best/construction-budget-tracking-software-civil-contractors',
      title: 'Best construction budget tracking software',
      text: 'Compare budget tracking options for civil contractors.',
    },
    {
      href: '/best/construction-management-dashboard-australia',
      title: 'Best construction management dashboard in Australia',
      text: 'Buyer guide comparing construction management dashboards for Australian civil contractors.',
    },
  ],
  dateModified: '2026-12-24',
};
