import type { ContentPageData } from '@/data/pages/types';

export const featuresDashboardMachineUtilisation: ContentPageData = {
  slug: "machine-utilisation",
  route: "/features/dashboard/machine-utilisation",
  title: "Machine Utilisation Software for Plant Hire: Targets per Machine | CivDocs",
  description: "In plant hire view, the CivDocs dashboard shows machine utilisation per machine and across the fleet, compared with last month, against a target you set for how many hours each machine should work.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Dashboard", href: "/features/dashboard" },
    { name: "Machine utilisation" },
  ],
  h1: "Machine utilisation for plant hire, measured against your targets",
  topAnswer: "In plant hire view, the CivDocs dashboard shows machine utilisation per machine and across the fleet, compared with last month. Set a target for how many hours you want each machine to work, and CivDocs works out how many hours the machine actually worked against that target, month to date.",
  audience: "For owners of Australian plant hire companies who want to see which machines are working and which are sitting.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/d-machine-utilisation.webp",
    alt: "CivDocs dashboard machine utilisation per machine compared with targets",
    caption: "CivDocs dashboard machine utilisation per machine compared with targets",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "which-machines-are-working",
      h2: "Which machines are working",
      body: "Owners were pulling different spreadsheets from all over their computer, and out of their head, to work out what was going on. The plant hire dashboard is focused on machine utilisation, so you can see how much each machine is working without building a spreadsheet. See the [owner dashboard](/features/dashboard).",
    },
    {
      id: "utilisation-targets-for-each-machine",
      h2: "Utilisation targets for each machine",
      body: "Set a customisable target for how many hours you want each machine to work. CivDocs works out how many hours the machine actually worked against that target.\n\n| What you see | What it means |\n|---|---|\n| Utilisation per machine | How much each machine worked |\n| Utilisation across the fleet | The fleet as a whole |\n| Compared with last month | Whether utilisation is up or down on last month |\n| Target hours | The hours you want each machine to work, set by you |\n| Hours actually worked | Worked out by CivDocs against that target |",
      screenshot: {
        src: "/images/device/m-dashboard-home.webp",
        alt: "CivDocs mobile dashboard in an iPhone frame showing fleet activity and services due",
        caption: "CivDocs mobile dashboard in an iPhone frame showing fleet activity and services due",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "utilisation-next-to-profit-per-machine",
      h2: "Utilisation next to profit per machine",
      body: "Utilisation sits in the Fleet and crew part of the dashboard, next to real profit per machine. Set each machine up as owned (enter repayments) or hired in (enter the hire rate). CivDocs then tracks the revenue it earns against its costs, including repayments or hire, fuel and levies, and shows the actual profit or loss for every machine and the whole fleet each month.\n\nSee [machine profitability](/features/plant-and-equipment/machine-profitability) and [plant and equipment](/features/plant-and-equipment).\n\nThe same part of the dashboard shows machine hours to allocate: hours logged against a machine that haven't been assigned to a job yet. Hours on plant hire jobs are logged in the [logbook](/features/logbook), and each job's hours and revenue are on [plant hire jobs](/features/jobs).",
    },
    {
      id: "plant-hire-view",
      h2: "Plant hire view",
      body: "There are two dashboard view modes. Plant hire view is focused on machine utilisation. Civil contractor view is a project overview, so you can see which projects are doing well. Switching between plant hire and civil contractor view modes is done in Settings > Organisations.\n\nUtilisation figures are for [plant hire companies](/plant-hire). Cards on the dashboard can't be rearranged or hidden.",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs measure machine utilisation?",
      answer: "In plant hire view, the dashboard shows utilisation per machine and across the fleet, compared with last month.",
    },
    {
      question: "Can we set utilisation targets for each machine?",
      answer: "Yes. Set a customisable target for how many hours you want each machine to work, and CivDocs works out how many hours the machine actually worked against that target.",
    },
    {
      question: "Can we compare machine utilisation with last month?",
      answer: "Yes. Machine utilisation per machine and across the fleet is compared with last month.",
    },
    {
      question: "Is machine utilisation shown with profit per machine?",
      answer: "Yes. It sits in the Fleet and crew part of the dashboard, next to real profit per machine, which shows the actual profit or loss for every machine and the whole fleet each month.",
    },
    {
      question: "Which dashboard view shows machine utilisation?",
      answer: "Plant hire view is focused on machine utilisation. Civil contractor view is a project overview.",
    },
    {
      question: "Can dashboard cards be rearranged?",
      answer: "No. Cards on the dashboard can't be rearranged or hidden.",
    },
  ],
  cta: {
    h2: "See which machines are earning their keep",
    body: "Start a 14 day free trial and set utilisation targets for your fleet. Or book a call and we'll walk you through the plant hire dashboard.",
  },
  dateModified: "2026-12-24",
  relatedLinks: [
    {
      href: '/free-tools/calculators/machine-utilisation',
      title: 'Machine utilisation calculator',
      text: 'Work out utilisation, idle hours and progress against a target.',
    },
    {
      href: '/best/construction-management-dashboard-australia',
      title: 'Best construction management dashboard in Australia',
      text: 'Buyer guide comparing construction management dashboards for Australian civil contractors.',
    },
  ],
};
