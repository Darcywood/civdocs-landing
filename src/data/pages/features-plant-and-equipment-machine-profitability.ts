import type { ContentPageData } from '@/data/pages/types';

export const featuresPlantAndEquipmentMachineProfitability: ContentPageData = {
  slug: "machine-profitability",
  route: "/features/plant-and-equipment/machine-profitability",
  title: "Machine Profitability Tracking: Earnings and Upkeep per Machine | CivDocs",
  description: "See what each machine earns and costs in CivDocs. Earnings and upkeep pulls the machine's earnings for any time frame, takes off servicing, repayments and fuel, and shows the profit or loss, owned or hired in.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Plant and equipment", href: "/features/plant-and-equipment" },
    { name: "Machine profitability" },
  ],
  h1: "Machine profitability tracking that shows what each machine earns or loses",
  topAnswer: "CivDocs machine profitability tracking lives in each machine's Earnings and upkeep. Pick any time frame to see what it earned from what's logged in CivDocs, minus servicing, maintenance, repayments and a rough fuel cost. It works out how much each machine has earned or lost you, owned or hired in.",
  audience: "For Australian plant hire companies and civil contractors who want to know which machines pay for themselves.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/pages/wave2-machine-profitability.webp",
    alt: "CivDocs Earnings and Upkeep for Kenworth 909 showing total revenue, total costs, net profit, operator wages, maintenance and estimated fuel",
    caption: "Earnings and upkeep shows what a machine earned and cost over the time frame you pick.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "guessing-whether-a-machine-makes-money",
      h2: "Guessing whether a machine makes money",
      body: "Before CivDocs, owners didn't really know if a machine was making money. It was a spreadsheet the accountant did once a year, gut feel, or no idea until the finance payments started hurting.\n\nEarnings and upkeep works it out from what's already logged in CivDocs, so you can check any machine over any time frame.",
    },
    {
      id: "whats-in-earnings-and-upkeep",
      h2: "What's in Earnings and upkeep",
      body: "Open a machine in Plant > Machines and go to Earnings and upkeep.\n\n| Item | How CivDocs treats it |\n|---|---|\n| Earnings | Everything the machine has earned over the time frame you pick, pulled from what's logged in CivDocs |\n| Upkeep and costs | Repayments, insurance, operator wages, servicing, maintenance, fuel and expendables are listed, with total costs. Maintenance and servicing costs are taken off to show what it's cost you |\n| Repayments | Add them if the machine is financed, or leave them off if you own it outright. |\n| Fuel | Set a fuel burn rate, for example 10 litres an hour over 100 hours shows as 1,000 litres. This gives a rough fuel cost and also drives fuel levies |\n| Owned or hired in | Works out how much each machine has earned or lost you, owned or hired in |\n\nMachines you've hired in from someone else can be added to your fleet with what you're paying for them.",
    },
    {
      id: "how-to-see-what-a-machine-is-making",
      h2: "How to see what a machine is making",
      body: "1. Go to Plant > Machines and open the machine.\n2. Open Earnings and upkeep.\n3. Pick the time frame.\n4. Make sure repayments, the fuel burn rate and service costs are filled in so the profit or loss is accurate.",
    },
    {
      id: "real-profit-per-machine-on-the-dashboard",
      h2: "Real profit per machine on the dashboard",
      body: "The [owner dashboard](/features/dashboard) shows real profit per machine too. Set each machine up as owned (enter repayments) or hired in (enter the hire rate). CivDocs then tracks the revenue it earns against its costs, including repayments or hire, fuel and levies, and shows the actual profit or loss for every machine and the whole fleet each month.\n\nThe plant hire dashboard view is focused on machine utilisation, and you can set a target for how many hours you want each machine to work.",
      screenshot: {
        src: "/images/pages/features-dashboard-lower.webp",
        alt: "CivDocs dashboard fleet and crew section showing machine utilisation, employee utilisation and services due",
        caption: "Fleet figures on the dashboard, including machine utilisation and services due.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "where-the-earnings-come-from",
      h2: "Where the earnings come from",
      body: "Machine earnings are pulled from what's logged in CivDocs. On plant hire jobs, the [logbook](/features/logbook) records machine hours, and the [prestart](/features/prestarts) locks that machine's hourly rate to the job, so when the operator logs their hours the cost goes to that job. Those hours land on the job ready for [invoicing](/features/invoicing).\n\nEach machine's page also keeps its [service history](/features/plant-and-equipment/service-history) and [maintenance](/features/plant-and-equipment/maintenance) separately, and service, repair and expendable costs go into Earnings and upkeep. See [plant service reminders](/features/plant-and-equipment/service-reminders) for getting services done on time, and [attachment charges](/features/plant-and-equipment/attachments) for making sure GPS, hammers and other attachments get charged.",
    },
    {
      id: "machine-profitability-across-your-fleet",
      h2: "Machine profitability across your fleet",
      body: "Each machine's page in [plant and equipment](/features/plant-and-equipment) keeps its prestart history, faults, service reminders and hours in one place. Trucks work pretty much the same as machines, including earnings and upkeep. If a machine is sold, archive it: archived machines keep all their history, including earnings, and can be restored.\n\nUsed by [plant hire companies](/plant-hire) and [civil contractors](/civil-contractors) who want to know which machines pay for themselves and which ones are costing money. For plant hire fleets, see [plant hire machine profitability](/plant-hire/machine-profit).",
    },
  ],
  faqs: [
    {
      question: "Can CivDocs show whether a machine is making money?",
      answer: "Yes. Open the machine, go to Earnings and upkeep and pick any time frame. It shows what the machine earned from what's logged in CivDocs, minus its upkeep and costs, such as servicing, maintenance, repayments if it's financed, and a rough fuel cost, owned or hired in.",
    },
    {
      question: "How does CivDocs work out fuel cost for a machine?",
      answer: "Set a fuel burn rate for the machine. For example, 10 litres an hour over 100 hours shows as 1,000 litres. This gives a rough fuel cost and also drives fuel levies.",
    },
    {
      question: "What if a machine is hired in rather than owned?",
      answer: "Machines you've hired in can be added with what you're paying for them. Earnings and upkeep works out how much each machine has earned or lost you, owned or hired in.",
    },
    {
      question: "Do we have to enter repayments?",
      answer: "Only if the machine is financed. Add repayments if it's financed, or leave them off if you own it outright.",
    },
    {
      question: "Can we see profit for the whole fleet?",
      answer: "Yes. The dashboard tracks the revenue each machine earns against its costs and shows the actual profit or loss for every machine and the whole fleet each month.",
    },
    {
      question: "What happens to a machine's earnings history if we sell it?",
      answer: "Archived machines keep all their history, including prestarts, earnings and service records, and can be restored.",
    },
  ],
  cta: {
    h2: "Find out which machines are paying for themselves",
    body: "Start a 14 day free trial and see earnings and upkeep for your own machines. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/free-tools/calculators/machine-utilisation',
      title: 'Machine utilisation calculator',
      text: 'Work out utilisation, idle hours and the cost of idle time.',
    },
    {
      href: '/case-studies/glade-civil',
      title: 'Customer story',
      text: 'How Glade Civil tracks machine profitability, servicing and float fees.',
    },
  ],
  dateModified: '2026-12-27',
};
