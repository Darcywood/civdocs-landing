import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookMasterDayDockets: ContentPageData = {
  slug: "master-day-dockets",
  route: "/features/logbook/master-day-dockets",
  title: "Master Day Docket for Hourly Hire Sites with Many Machines | CivDocs",
  description: "Master day dockets put every machine and hour on a big hourly hire site onto one docket for the day. The admin creates it, signs it off or sends it to the supervisor, and invoices a month in one go.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Logbook", href: "/features/logbook" },
    { name: "Master day dockets" },
  ],
  h1: "Master day dockets for hourly hire sites with lots of machines",
  topAnswer: "A master day docket is one docket for a whole site, for hourly hire jobs billing out something like 10 machines. Each operator does their prestart and logs their hours. At the end of the day the admin creates the master docket with every machine and hour there, adjusts it, and signs it off or sends it to the supervisor.",
  audience: "For Australian plant hire companies and civil contractors billing out lots of machines on one hourly hire job.",
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  screenshot: {
    src: "/images/pages/features-logbook-day-dockets-detail.webp",
    alt: "CivDocs signed master day docket MD-0002 showing machines, labour, a UTS attachment, a texted link signature and View PDF",
    caption: "A signed master day docket with every machine, labour and attachment for the day.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "the-problem-with-big-hourly-hire-sites",
      h2: "The problem with big hourly hire sites",
      body: "On big hourly hire sites, everything was jotted down with pen and paper, then someone tried to remember which machines worked, who worked, and what materials were delivered. Things always got missed.\n\nWith a master docket nothing gets missed, invoicing is much easier, and the client gets one clean docket at the end of the day with everything that happened on site, which keeps it neat and looks professional to the client.",
    },
    {
      id: "normal-day-docket-or-master-day-docket",
      h2: "Normal day docket or master day docket",
      body: "Master day dockets are an extension of the normal [day docket](/features/logbook/day-dockets). The difference is who puts the docket together.\n\n| | Normal day docket | Master day docket |\n|---|---|---|\n| Who creates it | Each operator, from their own logbook | The admin or supervisor, one for the whole site |\n| Supervisor signature | Each operator gets sign-off on the phone, or by SMS or email | Operators don't need a supervisor signature each. The admin signs off or sends it to the supervisor |\n| Machines on it | The operator's machine for that day | Every machine prestarted on the job that day, with no limit |\n| Turned on | Default for plant hire logbook jobs | Per job, in the job setup, by an admin only |\n| Best for | Wet hire jobs where each operator's day is signed off | Hourly hire jobs with lots of machines on one site |",
      screenshot: {
        src: "/images/device/m-logbook-day.webp",
        alt: "CivDocs operator logbook on a phone with the prestart done and hours logged for a master day docket site",
        caption: "CivDocs operator logbook on a phone with the prestart done and hours logged for a master day docket site",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "turning-master-dockets-on",
      h2: "Turning master dockets on",
      body: "Master dockets are turned on per job, in the job setup. Only admins can turn them on. Jobs that don't use them keep working with normal day dockets.",
    },
    {
      id: "how-a-master-day-docket-is-made",
      h2: "How a master day docket is made",
      body: "**1. Operators: prestart and log hours.** On a job with master dockets turned on, each operator just does their prestart and logs their hours. They don't have to worry about a supervisor signature.\n\n**2. Admin: create the master day docket.** At the end of the day, when the admin goes to create the master day docket, every machine that's been prestarted and every hour logged is sitting there ready to add in. The admin has full control to make any adjustments, and can add attachments, materials and charges, float fees, and anything else they need. It creates one big docket with everything that happened on site that day, including what materials moved. There's no limit on how many machines go on it.\n\n**Truck tracking loads go in automatically.** If a load in Truck Tracking has a material selected, its cost is applied to that day's master docket automatically, for example cut and fill loads.\n\n**3. Sign-off.** The admin either signs it off themselves or sends it to the supervisor for approval. Once signed off, it's emailed automatically to the job's day docket recipients.\n\n**4. Invoicing.** All the machines' rates go under that job, ready to invoice at the end of the month. Select the master dockets, for example Master Docket 5 or every master docket for the whole month, and click Create invoice.\n\nLike normal day dockets, master day dockets are branded with your logo and company colours once you upload your logo in Settings > Organisations. See [custom day dockets](/features/logbook/custom-day-dockets).",
    },
    {
      id: "invoicing-a-month-of-master-dockets",
      h2: "Invoicing a month of master dockets",
      body: "Because every machine's rates sit under the one job, end of month is a matter of selecting the master dockets and clicking Create invoice. See [end-of-month invoicing for plant hire](/plant-hire/end-of-month-invoicing) and [construction invoicing from dockets](/features/invoicing).\n\nMaster dockets sit on the [plant hire job](/features/jobs) like any other logged work, and they come from the same [digital plant hire logbook](/features/logbook) the operators use every day. For single-machine wet hire days, see [wet hire dockets](/plant-hire/wet-hire-dockets).",
    },
  ],
  faqs: [
    {
      question: "What is a master day docket?",
      answer: "A master day docket is one docket for a whole site, built for hourly hire jobs billing out something like 10 different machines. The admin or supervisor makes one docket for the whole site instead of every operator making their own.",
    },
    {
      question: "Who can turn on master day dockets?",
      answer: "Only admins. Master dockets are turned on per job, in the job setup.",
    },
    {
      question: "Do operators need a supervisor signature on master docket jobs?",
      answer: "No. On a job with master dockets turned on, each operator just does their prestart and logs their hours. The admin either signs off the master docket themselves or sends it to the supervisor for approval.",
    },
    {
      question: "Is there a limit on how many machines go on a master day docket?",
      answer: "No. There's no limit on how many machines go on it.",
    },
    {
      question: "Do truck loads go onto the master docket?",
      answer: "Yes, automatically. If a load in Truck Tracking has a material selected, its cost is applied to that day's master docket automatically.",
    },
    {
      question: "How do we invoice master day dockets at the end of the month?",
      answer: "All the machines' rates go under that job, ready to invoice at the end of the month. Select the master dockets, for example every master docket for the whole month, and click Create invoice.",
    },
    {
      question: "Are master day dockets branded with our logo?",
      answer: "Yes. Upload your logo in Settings > Organisations and your dockets are branded with your logo and company colours. If you trade under more than one name, you can assign a different logo and company name to each client.",
    },
  ],
  cta: {
    h2: "One docket for the whole site, every day",
    body: "Start a 14 day free trial and create a master day docket for your busiest hourly hire site. Or book a call and we'll walk you through it.",
  },
  dateModified: '2027-01-01',
};
