import type { ContentPageData } from '@/data/pages/types';

export const featuresDashboard: ContentPageData = {
  slug: "dashboard",
  route: "/features/dashboard",
  title: "Civil Construction Dashboard: Claims, Invoices, Jobs and Machines | CivDocs",
  description: "The CivDocs dashboard is the owner's morning check. See what's ready to claim and invoice, which jobs are running hot or over budget, and which machines are making money, all from what the crew logs on site.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Dashboard" },
  ],
  h1: "Every dollar, job and machine on one screen",
  topAnswer: "The CivDocs dashboard is the owner's morning check for civil contractors and plant hire companies. It pulls together what the crew logs on site, including timesheets, dockets, prestarts and machine hours, and shows what's ready to claim, what's ready to invoice, which jobs are running over and which machines are making money.",
  audience: "For Australian plant hire companies and civil contractors.",
  proof: {
    text: "\"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.\"",
    attribution: "Riley, RMF Concreting",
  },
  screenshot: {
    src: "/images/device/d-dashboard-owner.webp",
    alt: "CivDocs owner dashboard showing ready to claim, ready to invoice, forecast to claim and jobs over budget",
    caption: "CivDocs owner dashboard showing ready to claim, ready to invoice, forecast to claim and jobs over budget",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "the-spreadsheets-it-replaces",
      h2: "The spreadsheets it replaces",
      body: "The CivDocs dashboard gives an overview of everything happening across the jobs and the company at a glance, month to date, with all figures ex GST.\n\nOwners were pulling different spreadsheets from all over their computer, and out of their head, to work out what was going on. The dashboard gives an overview of everything happening across the jobs and the company at a glance. It runs month to date, with all figures ex GST.",
    },
    {
      id: "who-sees-what",
      h2: "Who sees what",
      body: "There's a different dashboard for each role:\n\n- **Employees:** the last three machines they've prestarted (so they rarely need to search for a machine), and whether they need to fill in their logbook. Not much else.\n- **Supervisors:** focused on the project they're assigned to. They can add materials, plant and costs straight from their dashboard.\n- **Admins:** all the metrics below.",
    },
    {
      id: "plant-hire-view-and-civil-contractor-view",
      h2: "Plant hire view and civil contractor view",
      body: "There are two dashboard view modes:\n\n- **Plant hire view:** focused on machine utilisation.\n- **Civil contractor view:** a project overview, so you can see which projects are doing well.\n\nSwitching between plant hire and civil contractor view modes is done in Settings > Organisations.",
    },
    {
      id: "money-ready-to-claim-ready-to-invoice-and-forecast",
      h2: "Money: ready to claim, ready to invoice and forecast",
      body: "The dashboard shows what is ready to claim, what is ready to invoice, and what you are on track to claim next.\n\n- **Ready to claim:** progress claims across all your projects. It shows work done but not yet claimed, per project, with a one-click Claim button. It also tracks the amount claimed, retention and variations.\n- **Ready to invoice:** every job that's been worked but isn't on an invoice yet. It shows the total, the number of jobs, and the age of the oldest unbilled work, so an invoice never gets missed. You can invoice from the dashboard too. See [construction invoicing](/features/invoicing).\n- **Forecast to claim and revenue:** what you're on track to claim next month, plus a 1, 3 or 6 month revenue forecast based on what's been earned so far. It also lists the top jobs this month.",
    },
    {
      id: "jobs-budget-tracking",
      h2: "Jobs: budget tracking",
      body: "Every project is shown as on target, running hot (spend ahead of progress) or over budget. Each one has two bars, budget spent against work complete, so you can rein in spending before it gets out of hand. The dashboard also shows totals across all jobs for over budget, running hot and not yet claimed.\n\nFor more on tracking costs on civil projects, see [civil contractors](/civil-contractors) and [civil contractor job cost tracking](/blog/civil-contractor-job-cost-tracking).",
      screenshot: {
        src: "/images/device/d-dashboard-budgets.webp",
        alt: "CivDocs dashboard budget tracking with budget spent against work complete for each project",
        caption: "CivDocs dashboard budget tracking with budget spent against work complete for each project",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "fleet-and-crew",
      h2: "Fleet and crew",
      body: "The dashboard shows fleet and crew figures, including machine utilisation, profit, leave and services due.\n\n- **Machine utilisation and profit:** utilisation per machine and across the fleet, compared with last month.\n- **Machine utilisation targets:** set a customisable target for how many hours you want each machine to work. CivDocs works out how many hours the machine actually worked against that target. More on [machine utilisation for plant hire](/features/dashboard/machine-utilisation).\n- **Real profit per machine:** set each machine up as owned (enter repayments) or hired in (enter the hire rate). CivDocs then tracks the revenue it earns against its costs, including repayments or hire, fuel and levies, and shows the actual profit or loss for every machine and the whole fleet each month. See [plant and equipment](/features/plant-and-equipment).\n- **Machine hours to allocate:** hours logged against a machine that haven't been assigned to a job yet.\n- **Employee utilisation:** billable hours as a share of paid hours, and each worker's hours split by machine and labour.\n- **Leave requests:** pending leave to approve.\n- **Services due and open faults:** machines overdue for a service by hours or kilometres, plus faults raised on [prestarts](/features/prestarts).\n- **Upcoming:** scheduled jobs and float bookings for the next 14 days, with overdue items flagged.",
    },
    {
      id: "acting-from-the-dashboard",
      h2: "Acting from the dashboard",
      body: "You can take action straight from the dashboard, such as approving leave, creating an invoice or dealing with a fault, without leaving the page. Float shifts can also be added from the main dashboard with Add float shift.\n\nCards on the dashboard can't be rearranged or hidden.",
      screenshot: {
        src: "/images/device/m-dashboard-home.webp",
        alt: "CivDocs mobile dashboard in an iPhone frame showing faults, approvals and services due",
        caption: "CivDocs mobile dashboard in an iPhone frame showing faults, approvals and services due",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "why-it-matters",
      h2: "Why it matters",
      body: "- An invoice or progress claim never gets missed.\n- Overspend shows up while there's still time to fix it, not at the end of the job.\n- You know which machines pay for themselves and which ones are costing you money.\n- Services and faults get dealt with before they turn into downtime.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.\"\n>\n> Riley, RMF Concreting\n\n> \"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"\n>\n> Ryan, Campbell Earthmoving",
    },
  ],
  faqs: [
    {
      question: "What does the CivDocs dashboard show?",
      answer: "It shows what's ready to claim and ready to invoice, revenue forecasts, project budget tracking, machine utilisation and real profit per machine, employee utilisation, pending leave, services due, open faults, and the next 14 days of scheduled jobs and float bookings. It runs month to date, with all figures ex GST.",
    },
    {
      question: "Do employees and supervisors see the same dashboard as admins?",
      answer: "No. Employees see the last three machines they've prestarted and whether they need to fill in their logbook. Supervisors see the project they're assigned to and can add materials, plant and costs. Admins see all the metrics.",
    },
    {
      question: "What's the difference between the plant hire and civil contractor dashboard?",
      answer: "The plant hire view is focused on machine utilisation. The civil contractor view is a project overview, so you can see which projects are doing well.",
    },
    {
      question: "Can we set utilisation targets for machines?",
      answer: "Yes. Set a customisable target for how many hours you want each machine to work, and CivDocs works out how many hours the machine actually worked against that target.",
    },
    {
      question: "Can we act on things straight from the dashboard?",
      answer: "Yes. You can approve leave, create an invoice or deal with a fault without leaving the page.",
    },
    {
      question: "Can dashboard cards be rearranged or hidden?",
      answer: "No. Cards on the dashboard can't be rearranged or hidden.",
    },
  ],
  cta: {
    h2: "See where your money, jobs and machines stand",
    body: "Start a 14 day free trial and see your own numbers on the dashboard. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/dashboard/ready-to-claim-and-invoice",
      title: "Ready to claim and ready to invoice",
      text: "Work done but not yet claimed, and jobs worked but not yet invoiced, with the age of the oldest unbilled work.",
    },
    {
      href: "/features/dashboard/machine-utilisation",
      title: "Machine utilisation",
      text: "Plant hire machine utilisation per machine and across the fleet, compared with last month, against the target hours you set.",
    },
    {
      href: "/best/construction-budget-tracking-software-civil-contractors",
      title: "Best construction budget tracking software",
      text: "Compare how civil contractors can track project budgets.",
    },
    {
      href: "/best/construction-management-dashboard-australia",
      title: "Best construction management dashboard in Australia",
      text: "Buyer guide comparing construction management dashboards for Australian civil contractors.",
    },
  ],
  dateModified: '2026-12-24',
};
