import type { ContentPageData } from '@/data/pages/types';

export const plantHireMachineProfit: ContentPageData = {
  slug: "machine-profit",
  route: "/plant-hire/machine-profit",
  title: "Plant Hire Machine Profitability: Profit or Loss for Every Machine | CivDocs",
  description: "CivDocs shows plant hire companies what each machine has earned or lost. Earnings and upkeep takes off servicing, repayments or hire, and fuel, and the dashboard shows real profit per machine each month.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Plant hire", href: "/plant-hire" },
    { name: "Machine profit" },
  ],
  h1: "Plant hire machine profitability, machine by machine",
  topAnswer: "CivDocs tracks plant hire machine profitability for every machine in the fleet, owned or hired in. Each machine's Earnings and upkeep shows what it earned over any time frame, takes off maintenance and servicing, and adds repayments if it's financed. The dashboard then shows the actual profit or loss for every machine and the whole fleet each month.",
  audience: "For plant hire owners who want to know which machines pay for themselves and which ones are costing money.",
  proof: {
    text: "\"Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.\"",
    attribution: "Riley, RMF Concreting",
  },
  screenshot: {
    src: "/images/device/d-machine-earnings.webp",
    alt: "CivDocs Earnings and upkeep for a plant hire machine showing revenue, maintenance, repayments and net profit",
    caption: "CivDocs Earnings and upkeep for a plant hire machine showing revenue, maintenance, repayments and net profit",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "a-spreadsheet-once-a-year-or-gut-feel",
      h2: "A spreadsheet once a year, or gut feel",
      body: "Owners didn't really know if a machine was making money. It was a spreadsheet the accountant did once a year, gut feel, or no idea until the finance payments started hurting.\n\nCivDocs works it out from what's logged on the jobs, so the answer is there for any time frame you pick.",
      screenshot: {
        src: "/images/device/m-dashboard-home.webp",
        alt: "CivDocs mobile dashboard in an iPhone frame showing fleet activity",
        caption: "CivDocs mobile dashboard in an iPhone frame showing fleet activity",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "earnings-and-upkeep-on-each-machine",
      h2: "Earnings and upkeep on each machine",
      body: "Go to Plant > Machines, open the machine, and open Earnings and upkeep. Pick any time frame and see everything the machine has earned, pulled from what's logged in CivDocs.\n\n- Maintenance and servicing costs are taken off to show what it's cost you.\n- Add repayments if it's financed, or leave them off if you own it outright.\n- Set a fuel burn rate, for example 10 litres an hour over 100 hours shows as 1,000 litres. This gives a rough fuel cost and also drives fuel levies.\n- It works out exactly how much each machine has earned or lost you, owned or hired in.\n\nMake sure repayments, the fuel burn rate and service costs are filled in so the profit or loss is accurate. Service costs come from [service history](/features/plant-and-equipment/service-history), and repair and expendable costs from [maintenance](/features/plant-and-equipment/maintenance). More on the screen itself is on [machine profitability tracking](/features/plant-and-equipment/machine-profitability).",
    },
    {
      id: "owned-or-hired-in",
      h2: "Owned or hired in",
      body: "Machines you've hired in from someone else can be added too, with what you're paying for them. On the dashboard, set each machine up as owned (enter repayments) or hired in (enter the hire rate). CivDocs then tracks the revenue it earns against its costs, including repayments or hire, fuel and levies, and shows the actual profit or loss for every machine and the whole fleet each month.\n\n| Machine | Set up as | Costs counted against revenue |\n|---|---|---|\n| Owned outright | Owned | Maintenance, servicing and fuel |\n| Financed | Owned, with repayments entered | Repayments, maintenance, servicing and fuel |\n| Hired in from someone else | Hired in, with the hire rate entered | Hire, fuel and levies |",
    },
    {
      id: "the-fleet-on-the-dashboard",
      h2: "The fleet on the dashboard",
      body: "The dashboard is the owner's morning check, and it runs month to date, with all figures ex GST. For plant hire, the plant hire view is focused on machine utilisation.\n\n- **Machine utilisation and profit:** utilisation per machine and across the fleet, compared with last month.\n- **Machine utilisation targets:** set a customisable target for how many hours you want each machine to work. CivDocs works out how many hours the machine actually worked against that target.\n- **Real profit per machine:** the actual profit or loss for every machine and the whole fleet each month.\n- **Machine hours to allocate:** hours logged against a machine that haven't been assigned to a job yet.\n\nSee the [CivDocs dashboard](/features/dashboard) for everything else on the screen.",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs plant hire logbook on a phone logging the hours a machine earns from",
        caption: "CivDocs plant hire logbook on a phone logging the hours a machine earns from",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "getting-the-earnings-right-in-the-first-place",
      h2: "Getting the earnings right in the first place",
      body: "Profit per machine is only as good as what's logged. On wet hire days, the operator logs hours, attachments and charges in the [logbook](/features/logbook), and [attachments](/features/plant-and-equipment/attachments) are charged at a flat daily rate or hourly rate. For dry hire, scheduling a machine on a job adds it to the job's revenue automatically, see [dry hire](/plant-hire/dry-hire). Clients on agreed rates can have [per-client charge out rates](/plant-hire/client-rates).\n\nServices and faults also show on each machine's page, with [plant service reminders](/features/plant-and-equipment/service-reminders) before a machine is due. Machine profit is one part of [CivDocs for plant hire companies](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "How does CivDocs work out profit per machine?",
      answer: "Each machine's Earnings and upkeep shows everything the machine has earned over the time frame you pick, pulled from what's logged in CivDocs. Maintenance and servicing costs are taken off, and repayments can be added if it's financed.",
    },
    {
      question: "Can I see profit for machines I've hired in?",
      answer: "Yes. Machines you've hired in from someone else can be added with what you're paying for them. CivDocs works out how much each machine has earned or lost you, owned or hired in.",
    },
    {
      question: "Does it include fuel?",
      answer: "Yes. Set a fuel burn rate on the machine, for example 10 litres an hour, which gives a rough fuel cost and also drives fuel levies.",
    },
    {
      question: "Can I compare machine utilisation with a target?",
      answer: "Yes. Set a customisable target for how many hours you want each machine to work, and CivDocs works out how many hours the machine actually worked against that target.",
    },
    {
      question: "Where do I find Earnings and upkeep?",
      answer: "Go to Plant > Machines, open the machine, and open Earnings and upkeep. Then pick the time frame.",
    },
    {
      question: "Is machine profit shown for the whole fleet?",
      answer: "Yes. The dashboard shows the actual profit or loss for every machine and the whole fleet each month, and machine utilisation per machine and across the fleet, compared with last month.",
    },
  ],
  cta: {
    h2: "Find out which machines are making money",
    body: "Start a 14 day free trial and check Earnings and upkeep on your own machines. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
