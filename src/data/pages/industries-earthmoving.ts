import type { ContentPageData } from '@/data/pages/types';

export const industriesEarthmoving: ContentPageData = {
  slug: "earthmoving",
  route: "/industries/earthmoving",
  title: "Earthmoving Software Australia: Loads, Machine Hours and Site Diary | CivDocs",
  description: "CivDocs is earthmoving software for Australian earthmoving and excavation contractors. Count truck loads by number plate, capture machine hours from prestarts, and keep each day's site diary in one place.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Industries" },
    { name: "Earthmoving" },
  ],
  h1: "Earthmoving software for Australian earthmoving and excavation contractors",
  topAnswer: "CivDocs is earthmoving software for Australian earthmoving and excavation contractors. Truck captains and drivers count loads by number plate, prestarts capture each machine's hours, and supervisors keep the day's site diary with dockets, notes, plant and labour. It all lands on the project, so you can see costs, budgets and what's ready to claim.",
  audience: "For Australian earthmoving and excavation contractors running machines, trucks and crews across their own projects and clients' jobs.",
  proof: {
    text: "\"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"",
    attribution: "Ryan, Campbell Earthmoving",
  },
  screenshot: {
    src: "/images/device/m-site-diary-day.webp",
    alt: "CivDocs site diary on a phone with an earthworks day's notes, photos, plant and labour",
    caption: "CivDocs site diary on a phone with an earthworks day's notes, photos, plant and labour",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "paper-load-books-lost-photos-and-machine-hours-nobody-wrote-down",
      h2: "Paper load books, lost photos and machine hours nobody wrote down",
      body: "Before digital records, earthworks crews counted loads by hand in a book. Loads got missed, the book got left in the back of the truck, and the numbers got forgotten. Supervisors tried to keep a paper diary and took photos on their phones, and the photos got lost straight away, so nobody really knew what was happening on site each day.\n\nCivDocs puts those records on the crew's phones, against the project they belong to. What gets logged on site is what the office sees.",
      screenshot: {
        src: "/images/device/d-project-costs.webp",
        alt: "CivDocs project cost tracking showing site data rolled up by project scope",
        caption: "CivDocs project cost tracking showing site data rolled up by project scope",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "what-an-earthmoving-contractor-gets-with-civdocs",
      h2: "What an earthmoving contractor gets with CivDocs",
      body: "Each part of the job has its own page with more detail.\n\n| Part of the job | What CivDocs does | More detail |\n|---|---|---|\n| Truck loads | Trucks are added by number plate, and every load is tapped in with tonnes or cubic metres and a time stamp | [Truck load tracking for earthmoving](/industries/earthmoving/truck-loads) |\n| Machine hours | The prestart records machine hours, checks them against the last prestart, and the machine shows up in the site diary with the operator's name and hours | [Excavator and machine hour tracking](/industries/earthmoving/machine-hours) |\n| Site diary | Dockets, tasks, notes, photos, plant, labour hours and materials for each day on site | [Digital site diary for earthworks crews](/industries/earthmoving/site-diary) |\n| Survey and machine control | Survey files and machine control file transfer onto the in-cab tablet | [Survey files and machine control](/industries/earthmoving/survey-and-machine-control) |\n| Equipment maintenance | 250 hr and 500 hr service timelines, field service reports, cutting edges, ripper tines and machine profit | [Earthmoving equipment maintenance software](/industries/earthmoving/equipment-maintenance-software) |\n| Project costs | Timesheets, prestarts, materials and truck loads costed to the right project scope | [Civil contractor job cost tracking](/civil-contractors/job-cost-tracking) |\n| Budgets | Every project shown as on target, running hot or over budget | [Project budget tracking](/civil-contractors/project-budgets) |\n| Hourly work | Hourly and day-rate work invoiced straight from a project, separate from progress claims | [Invoicing hourly work from a project](/civil-contractors/hourly-work-invoicing) |\n| Crew hours | Weekly timesheets logged against the project and scope, submitted for sign-off | [Civil contractor timesheets](/civil-contractors/timesheets) |\n| Earthmoving dockets | Digital day dockets for excavators, dozers and loaders, with attachments, floats, supervisor sign-off and your logo | [Earthmoving dockets](/plant-hire/earthmoving-dockets) |",
    },
    {
      id: "who-its-for",
      h2: "Who it's for",
      body: "CivDocs is built for civil contractors running their own projects with progress claims, and for plant hire companies doing wet hire across clients' jobs. A lot of earthmoving and excavation businesses do a mix of both.\n\n- **Running your own projects:** use civil contractor view, with projects, the site diary, truck tracking, timesheets and progress claims.\n- **Hiring machines out with an operator:** use plant hire view, with the [logbook](/features/logbook), [day dockets](/features/logbook/day-dockets) and [plant hire invoicing](/plant-hire/end-of-month-invoicing).\n\nSee [CivDocs for civil contractors](/civil-contractors) and [CivDocs for plant hire](/plant-hire) for each side.",
    },
    {
      id: "from-site-to-the-project-costs",
      h2: "From site to the project costs",
      body: "On civil contractor projects, the site diary is where the supervisor brings everything together for the project costs.\n\n- **Prestarts:** when an employee does a prestart and selects the project and project scope, it comes up in the site diary for the supervisor. The hours are assigned to the project automatically.\n- **Timesheets:** when an employee does their timesheet and selects the project and project scope, it pops up in the site diary. The supervisor can edit the hours, and they go onto the labour cost code.\n- **Truck loads:** each load lands on the project scope as a cost, especially when the docket is attached, and comes off the quantity still to come in.\n- **Docket photos:** a truck comes in, you take a photo of the docket and upload it against the project scope.\n\nThe [owner's dashboard](/features/dashboard) then shows what's ready to claim, what's ready to invoice and which projects are running over.",
      screenshot: {
        src: "/images/pages/features-dashboard.webp",
        alt: "CivDocs owner dashboard showing ready to claim, ready to invoice, forecast to claim and jobs over budget",
        caption: "The CivDocs dashboard month to date, with claims, invoices and job budgets on one screen.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "plant-prestarts-and-the-crew",
      h2: "Plant, prestarts and the crew",
      body: "Earthmoving fleets need their prestarts, faults and services in the same place as their costs. CivDocs [prestarts](/features/prestarts) are a 3-step checklist on the phone, and a fault notifies the mechanic straight away. [Plant and equipment](/features/plant-and-equipment) keeps each machine's prestart history, faults, service reminders and hours, and [service reminders](/features/plant-and-equipment/service-reminders) email the people on your list before a machine is due.\n\nCrews see where they're going in [scheduling](/features/scheduling), which sends an SMS with the start time, a map pin and the supervisor's contact details once the schedule is released.",
    },
  ],
  faqs: [
    {
      question: "What is earthmoving software?",
      answer: "Earthmoving software is what an earthmoving or excavation contractor uses to record what happens on site, such as truck loads, machine hours, the site diary and crew hours, and turn it into project costs, claims and invoices. CivDocs does this for Australian earthmoving and excavation contractors.",
    },
    {
      question: "Can CivDocs count truck loads on earthworks?",
      answer: "Yes. In truck tracking, trucks are added by number plate, and every load is tapped in with Add load. Each load records tonnes or cubic metres and is time stamped, and the docket can be attached as a time-stamped photo.",
    },
    {
      question: "How are machine hours captured?",
      answer: "Machine hours are entered on the prestart. The hours are checked against the last prestart for that machine, and when an operator does their prestart, the machine shows up in the site diary already filled in with the operator's name and hours.",
    },
    {
      question: "Is CivDocs for earthmoving businesses that also hire plant out?",
      answer: "Yes. CivDocs has a civil contractor view for your own projects and a plant hire view for wet hire on clients' jobs, with the logbook, day dockets and plant hire invoicing.",
    },
    {
      question: "Can I see if a project is going over budget?",
      answer: "Yes. On the dashboard, every project is shown as on target, running hot (spend ahead of progress) or over budget, with two bars for budget spent against work complete.",
    },
    {
      question: "Does CivDocs work for excavation contractors on progress claims?",
      answer: "Yes. The dashboard shows progress claims across all your projects, with work done but not yet claimed per project, and a one-click Claim button. It also tracks the amount claimed, retention and variations.",
    },
  ],
  cta: {
    h2: "Get your loads, machine hours and site diary off paper",
    body: "Start a 14 day free trial and see how CivDocs works for your earthmoving jobs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: '/industries/earthmoving/truck-loads',
      title: 'Truck load tracking for earthmoving',
    },
    {
      href: '/industries/earthmoving/machine-hours',
      title: 'Excavator and machine hour tracking',
    },
    {
      href: '/industries/earthmoving/site-diary',
      title: 'Digital site diary for earthworks crews',
    },
    {
      href: '/industries/concreting',
      title: 'Concrete contractor software',
    },
  ],
  dateModified: '2027-01-01',
};
