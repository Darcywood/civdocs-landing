import type { ContentPageData } from '@/data/pages/types';

export const civilContractorsJobCostTracking: ContentPageData = {
  slug: 'job-cost-tracking',
  route: '/civil-contractors/job-cost-tracking',
  title: 'Civil Contractor Job Costing Software: Costs by Project Scope | CivDocs',
  description:
    'CivDocs job costing for civil contractors. Timesheets, prestarts, materials and truck loads land on the right project scope, and supervisors check them in the site diary.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Civil Contractors', href: '/civil-contractors' },
    { name: 'Job cost tracking' },
  ],
  h1: 'Job cost tracking for civil contractors, by project scope',
  topAnswer:
    "CivDocs job costing for civil contractors puts every cost against the project scope it belongs to. Crew timesheets go onto the scope's labour cost, prestarts bring machines and hours into the site diary, materials and charges and truck loads land on the scope as costs, and the supervisor checks it all in the site diary.",
  audience:
    "For Australian civil contractors who want to see what each part of a project is costing while it's still running.",
  proof: {
    text: '"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we\'re making money."',
    attribution: 'Riley, RMF Concreting',
  },
  screenshot: {
    src: '/images/device/d-project-costs.webp',
    alt: 'CivDocs project cost tracking showing labour, plant and materials costs by project scope',
    caption: 'CivDocs project cost tracking showing labour, plant and materials costs by project scope',
    width: 1600,
    height: 1064,
    device: 'desktop',
  },
  sections: [
    {
      id: 'why-job-costs-only-showed-up-at-the-end-of-the-month',
      h2: 'Why job costs only showed up at the end of the month',
      body: 'Before, project costs lived in a spreadsheet that someone updated when they had time. Hours came in on paper timesheets, truck dockets sat in cabs and utes, and materials got written on the back of a docket or never charged at all. By the time the numbers were added up, the job was done and there was nothing left to fix.\n\nCivDocs builds the cost from what the crew logs each day. Each person picks the project and the project scope when they log their work, so the cost lands in the right place without the office sorting it out later.',
    },
    {
      id: 'where-each-cost-comes-from',
      h2: 'Where each cost comes from',
      body: "Every cost on a civil project starts with someone on site logging it against a project and a project scope.\n\n| Cost | Where it's logged | Where it lands |\n|---|---|---|\n| Labour | [Crew timesheets](/civil-contractors/timesheets), with the project and project scope selected | The labour cost code for that project and project scope, after the supervisor checks it in the site diary |\n| Plant and machines | Prestarts, with the project and project scope selected | Flagged in the site diary, where the supervisor or admin picks the machine costs and can change hours |\n| Materials and charges | Added by the crew, with documents attached if needed | Against the project cost and scope |\n| Truck loads and dockets | [Truck tracking](/features/truck-tracking), with the docket photo attached | On the project scope as a cost, and taken off the quantity still to come in |\n| Docket photos | Uploaded in the [site diary](/features/site-diary) against the project scope | Kept with that day's record for the scope |",
    },
    {
      id: 'project-scopes-and-cost-codes',
      h2: 'Project scopes and cost codes',
      body: 'A project scope is a measurable piece of work, like 300 m of subsoil drain or 2,500 t of rock. Each scope has cost codes for labour, plant and materials, and the budget sits inside those cost codes, so budget against actual compares like with like.\n\nCivDocs comes with common cost codes, for example 3100-L, 3100-P and 3100-M for rock install labour, plant and materials, and you can add your own to match how you track costs. This page covers how the costs get onto each scope. For the owner\'s view across all projects, see the [owner dashboard](/features/dashboard), which shows each project as on target, running hot or over budget.',
      screenshot: {
        src: '/images/device/d-project-scopes.webp',
        alt: 'CivDocs project scopes and cost codes set up for a civil project',
        caption: 'CivDocs project scopes and cost codes set up for a civil project',
        width: 1600,
        height: 1064,
        device: 'desktop',
      },
    },
    {
      id: 'the-site-diary-is-where-the-supervisor-checks-the-costs',
      h2: 'The site diary is where the supervisor checks the costs',
      body: 'On civil contractor projects, the site diary is where the supervisor brings everything together for the project costs.\n\n- **Prestarts:** when an employee does a prestart and selects the project and project scope, it comes up in the site diary for the supervisor. The hours are assigned to the project automatically, and the site diary flags it for the supervisor.\n- **Timesheets:** when an employee does their timesheet and selects the project and project scope, it pops up in the site diary. The supervisor can edit the hours, and they go onto the labour cost code for that project and scope.\n- **Dockets:** uploaded against the project and project scope in the same way.\n\nEach machine has a day rate or an hourly rate. When a machine is added to the site diary, the supervisor or admin chooses which rate to use, and can change any hours if needed.',
    },
    {
      id: 'truck-loads-come-off-the-quantity-still-to-come-in',
      h2: 'Truck loads come off the quantity still to come in',
      body: 'On civil projects, each truck load lands on the project scope as a cost, especially when the docket is attached. It also comes off the quantity still to come in, automatically. If 1,000 tonne of rock is ordered and a 30 tonne load comes in, 970 tonne is left, with no supervisor working it out by hand.',
      screenshot: {
        src: '/images/device/m-site-diary-day.webp',
        alt: 'CivDocs site diary on a phone where the supervisor checks the day\'s costs',
        caption: 'CivDocs site diary on a phone where the supervisor checks the day\'s costs',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'who-sees-the-dollar-figures',
      h2: 'Who sees the dollar figures',
      body: 'Not everyone on site needs to see costs, so the site diary shows different things to each role:\n\n- **Admins:** see everything, including progress and all the dollar figures. They can add costs and anything else they need.\n- **Supervisors:** see progress as quantities still to be done, but no dollar figures.\n- **Employees:** see no progress and no dollar figures. They can add dockets.',
    },
    {
      id: 'looking-back-at-what-a-day-cost',
      h2: 'Looking back at what a day cost',
      body: 'You can search back through previous days in the site diary and look at people\'s tasks and photos. Inside the project, open Site Diary and click Export Data to export everything out, which is handy when a client or head contractor asks what happened on a particular day.',
    },
    {
      id: 'job-costing-for-civil-contractors-and-the-guide',
      h2: 'Job costing for civil contractors, and the guide',
      body: 'CivDocs is built for [civil contractors](/civil-contractors) running their own projects, and it also covers plant hire work in the same system. If you want the background on how real-time job costing works and why month-end accounting is too late, read the guide to [civil contractor job cost tracking](/blog/civil-contractor-job-cost-tracking).',
    },
    {
      id: 'what-customers-say',
      h2: 'What customers say',
      body: '> "CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk."\n>\n> Ryan, Campbell Earthmoving',
    },
  ],
  faqs: [
    {
      question: 'How do labour costs get onto a project scope?',
      answer:
        'Each employee selects the project and project scope on their timesheet. It pops up in the site diary, where the supervisor can edit the hours, and the hours go onto the labour cost code for that project and project scope.',
    },
    {
      question: 'How are machine costs added to a project?',
      answer:
        "When an operator does a prestart and selects the project and project scope, it comes up in the site diary for the supervisor, already filled in with the operator's name and hours. Each machine has a day rate or an hourly rate, and the supervisor or admin chooses which to use and can change the hours.",
    },
    {
      question: 'Can supervisors see dollar figures?',
      answer:
        'No. Supervisors see progress as quantities still to be done, but no dollar figures. Admins see everything, including progress and all the dollar figures.',
    },
    {
      question: 'Do truck loads count towards project quantities?',
      answer:
        'Yes. On civil projects, each load lands on the project scope as a cost and comes off the quantity still to come in automatically. For example, 1,000 tonne ordered with a 30 tonne load in leaves 970 tonne.',
    },
    {
      question: 'Can I export the site diary for a project?',
      answer:
        'Yes. Inside the job or project, click Site Diary, then Export Data to export everything out. You can also search back through previous days.',
    },
  ],
  cta: {
    h2: 'See what each scope is costing while the job is still running',
    body: "Start a 14 day free trial and log a week of timesheets, prestarts and dockets against your project scopes. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/features/site-diary',
      title: 'Site diary',
      text: 'Everything that happens on site for the day, in one place.',
    },
    {
      href: '/civil-contractors/timesheets',
      title: 'Crew timesheets',
      text: 'Hours logged against the project and project scope.',
    },
    {
      href: '/features/truck-tracking',
      title: 'Truck tracking',
      text: 'Loads costed to the project scope and taken off the quantity.',
    },
    {
      href: '/case-studies/rmf-concreting-earthworks',
      title: 'Customer story',
      text: 'How RMF Concreting & Earthworks tracks job costs between earthworks and concrete.',
    },
    {
      href: '/best/civil-job-costing-software-australia',
      title: 'Best civil job costing software',
      text: 'Compare the best civil job costing software used by Australian contractors.',
    },
    {
      href: '/best/civil-cost-tracking-software-australia',
      title: 'Best civil cost tracking software',
      text: 'A multi-option shortlist of civil cost tracking software in Australia.',
    },
    {
      href: '/best/construction-purchase-order-software-australia',
      title: 'Best construction purchase order software Australia',
      text: 'Compare purchase order software for Australian civil contractors.',
    },
  ],
  dateModified: '2026-12-24',
};
