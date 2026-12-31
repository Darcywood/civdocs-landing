import type { ContentPageData } from '@/data/pages/types';

export const featuresJobs: ContentPageData = {
  slug: "jobs",
  route: "/features/jobs",
  title: "Plant Hire Job Management Software: Revenue, Hours and Invoicing | CivDocs",
  description: "Plant hire job management in CivDocs. See every job's revenue, hours worked and what's ready to invoice, open a job to see everything logged on it, and create the invoice from there.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Jobs" },
  ],
  h1: "Plant hire job management software for hourly hire work",
  topAnswer: "CivDocs jobs are the plant hire side of the business, for hourly hire work. The jobs overview shows every job's revenue, hours worked and what's ready to be invoiced. Open a job to see everything logged on it, from machine hours and attachments to materials, fuel levy and allowances, with total revenue, then create the invoice from the job.",
  audience: "For Australian plant hire companies running hourly hire and wet hire jobs across clients' sites.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/device/d-jobs-list.webp",
    alt: "CivDocs Plant Hire Jobs overview showing job cards with machines, hours and revenue",
    caption: "CivDocs Plant Hire Jobs overview showing job cards with machines, hours and revenue",
    width: 1600,
    height: 1064,
    device: "desktop",
  },
  sections: [
    {
      id: "what-jobs-used-to-look-like",
      h2: "What jobs used to look like",
      body: "At the end of the month, the office collected everyone's paper docket books and added up the machine hours, attachments and float fees by hand, hoping nothing got missed. A lot of the time things did get missed. Then it all had to be typed into Xero manually.\n\nIn CivDocs everything logged on a job through the logbook and site diary sits on that job, so the office can see where each job is at without collecting paperwork.",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs operator logbook on a phone logging hours against the job",
        caption: "CivDocs operator logbook on a phone logging hours against the job",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "the-jobs-overview",
      h2: "The jobs overview",
      body: "Clicking into Jobs gives a main overview of all jobs. For each job it shows the revenue, hours worked and what's ready to be invoiced. From each job you can click Open job or Create invoice.\n\nThe Jobs page has three tabs: Jobs, Clients and Archived. The Clients tab is covered on the [clients page](/features/clients). Every docket has its own number, and you can search the docket number in the Jobs menu.",
    },
    {
      id: "setting-up-a-job",
      h2: "Setting up a job",
      body: "Admins create jobs by default. A setting in Organisations lets employees and supervisors create their own jobs.\n\n| Job setup field | What it's used for |\n|---|---|\n| Client | Links the job to a client, whose rates then apply |\n| Site location | Where the job is. Scheduling uses it to send the operator a link with their schedule |\n| Supervisor name and contact number | The site contact, also used by Scheduling |\n| Day docket recipients | Day dockets are emailed to these people automatically |\n| Supervisor sign-off settings | Includes No supervisor sign off required, for jobs that don't need day dockets |\n| Plans | Plans saved on the job |\n| Site allowance | Site allowance for the job |\n| Site survey files | Survey files saved on the job |\n\nMaster day dockets are also turned on per job, in the job setup, by an admin. See [master day dockets](/features/logbook/master-day-dockets).",
    },
    {
      id: "inside-a-job",
      h2: "Inside a job",
      body: "Opening a job shows everything logged on it, through the logbook and site diary:\n\n- machine hours used\n- attachments\n- labour hours\n- materials and charges\n- fuel levy\n- allowances paid\n\nThe total revenue for the job shows at the bottom, along with a Create invoice button. Site documents can also be saved on the job, such as TMPs, TGSs (traffic guidance schemes), JSAs and site plans. The hours come from the [digital plant hire logbook](/features/logbook), and the dockets are covered on [branded day dockets](/features/logbook/day-dockets).",
      screenshot: {
        src: "/images/device/d-job-detail.webp",
        alt: "CivDocs job page showing machine hours, labour, attachments, charges and dockets",
        caption: "CivDocs job page showing machine hours, labour, attachments, charges and dockets",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "rates-on-a-job-come-from-the-client",
      h2: "Rates on a job come from the client",
      body: "Rates can't be set per job. They're set per client, and client rates always override the standard machine rates. For example, if a grader's normal rate is $160 an hour and Client B is charged $180, a job linked to Client B charges that grader at $180. See [client rates for plant hire](/features/clients).",
    },
    {
      id: "invoicing-from-the-job",
      h2: "Invoicing from the job",
      body: "Create invoice takes you to the invoice creator. Click Add line item and it pulls through all the information from the logbook: machines, hours, travel, attachments and the rest. Select what you need and you're good to go.\n\nFor end-of-month invoicing, filter by date, pick the 1st to the 31st (or whatever dates), and it automatically grabs every chargeable item on that job in that time frame. The invoice is pushed into Xero, MYOB or QuickBooks, with all the hours going through in bulk, and anything that needs tweaking can be edited in the accounting software. See [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing) and [construction invoicing from dockets](/features/invoicing).\n\nJobs are one part of how CivDocs works for [plant hire companies](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "What does the jobs overview show?",
      answer: "Clicking into Jobs gives a main overview of all jobs. For each job it shows the revenue, hours worked and what's ready to be invoiced, with Open job and Create invoice buttons.",
    },
    {
      question: "Who can create jobs in CivDocs?",
      answer: "Admins only by default. A setting in Organisations lets employees and supervisors create their own jobs.",
    },
    {
      question: "Can we set different rates for each job?",
      answer: "Rates can't be set per job. They're set per client, and client rates always override the standard machine rates on any job linked to that client.",
    },
    {
      question: "What shows inside a job?",
      answer: "Everything logged on it through the logbook and site diary: machine hours used, attachments, labour hours, materials and charges, fuel levy and allowances paid. The total revenue for the job shows at the bottom, with a Create invoice button.",
    },
    {
      question: "Can site documents be saved on a job?",
      answer: "Yes. Site documents can be saved on the job, such as TMPs, TGSs (traffic guidance schemes), JSAs and site plans.",
    },
    {
      question: "How do we invoice a job at the end of the month?",
      answer: "Click Create invoice on the job, click Add line item, filter by date and pick the range, for example the 1st to the 31st. It grabs every chargeable item on that job in that time frame, and the invoice is pushed into Xero, MYOB or QuickBooks.",
    },
  ],
  cta: {
    h2: "See every job's revenue and what's ready to invoice",
    body: "Start a 14 day free trial and set up your plant hire jobs in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/jobs/materials-and-charges",
      title: "Materials and charges",
      text: "Materials and charges added in the logbook go onto the day docket and the job for invoicing.",
    },
  ],
  dateModified: '2026-12-24',
};
