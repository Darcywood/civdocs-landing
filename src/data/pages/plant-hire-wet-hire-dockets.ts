import type { ContentPageData } from '@/data/pages/types';

export const plantHireWetHireDockets: ContentPageData = {
  slug: "wet-hire-dockets",
  route: "/plant-hire/wet-hire-dockets",
  title: "Wet Hire Docket App: Digital Day Dockets from the Logbook | CivDocs",
  description: "CivDocs is a wet hire docket app for plant hire. Operators log machine hours, attachments and charges on their phone, get supervisor sign-off, and a branded PDF day docket is emailed to the job's recipients.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Plant hire", href: "/plant-hire" },
    { name: "Wet hire dockets" },
  ],
  h1: "Wet hire docket app for plant hire jobs",
  topAnswer: "CivDocs works as a wet hire docket app for plant hire companies. The operator does a prestart, logs machine hours, attachments, labour, travel and charges on their phone, and gets the supervisor to sign off on site or by SMS or email. They then create a branded PDF day docket, emailed automatically to the job's recipients.",
  audience: "For Australian plant hire companies charging wet hire and hourly hire on clients' jobs.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/pages/features-logbook-detail.webp",
    alt: "CivDocs daily logbook with Sunday 22 November expanded, showing 9 hours 30 minutes logged, a completed prestart, a signed master docket and a UTS attachment",
    caption: "A wet hire day in the CivDocs logbook, with prestart, hours and attachments ready for the docket.",
    width: 1440,
    height: 804,
  },
  sections: [
    {
      id: "what-wet-hire-dockets-used-to-involve",
      h2: "What wet hire dockets used to involve",
      body: "Wet hire means the machine goes out with an operator, and the client pays for the hours worked. That only works if every hour, attachment and extra charge ends up on a docket the client agrees to.\n\nOperators used paper docket books. At the end of the day someone tore out the carbon copy, and at the end of the month the office collected everyone's books and added up machine hours, attachments and float fees by hand. A lot of the time things got missed. Admins couldn't see anyone's logbook because it was sitting in a paper book in the cab.\n\nWith CivDocs the docket starts on the operator's phone. Admins have access to every logbook at all times, so instead of chasing a photo of a docket book, they open the app and see what's been going on that week.",
    },
    {
      id: "how-a-wet-hire-docket-is-made-in-civdocs",
      h2: "How a wet hire docket is made in CivDocs",
      body: "A wet hire day follows the same order in the logbook, from the prestart through to the emailed docket.\n\n1. **Prestart.** The operator taps Add prestart and does their prestart on the machine. People who aren't on a machine tap Log labour hours instead.\n2. **Log hours.** They tap Log hours, pick the times for the day and put their breaks in. Custom rates such as overtime, triple time, night shifts and inclement weather can be set up so the day is charged correctly. What they write under Work completed is what appears on the day docket.\n3. **Attachments.** Chargeable items like GPS, a UTS (robotic total station) or hammers are added next, charged at a flat rate for the day or an hourly rate. Float shifts are added from the attachments section too.\n4. **Labour and travel.** Labour hours and travel hours can be added. Travel can be charged at a labour rate or a machine rate.\n5. **Client's docket.** The operator can add the client's own docket, which shows on your day docket for cross-referencing when a client queries the hours.\n6. **Materials and charges.** Custom materials and charges, as descriptive as you want, for example a load of topsoil at $200. They're turned on per job.\n7. **Supervisor sign-off.** A purple Supervisor sign-off button pops up. The operator can hand the phone to the supervisor on site, or send it to him by SMS or email if he's off site. See [supervisor sign-off by SMS or email](/features/logbook/supervisor-sign-off).\n8. **Create the day docket.** After sign-off the operator taps Create day docket, checks the preview, and it creates a PDF with the company's logo showing the machine and its hours, labour and travel, attachments, and materials and charges. It's emailed automatically to the day docket recipients set on the job.\n\nFor the full walkthrough of the logbook, see the [digital plant hire logbook](/features/logbook).",
      screenshot: {
        src: "/images/pages/features-logbook-day-dockets-detail.webp",
        alt: "CivDocs signed master day docket MD-0002 showing machines, labour, a UTS attachment, a texted link signature and View PDF",
        caption: "A signed day docket showing machines, labour, attachments and View PDF.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "what-goes-on-a-wet-hire-day-docket",
      h2: "What goes on a wet hire day docket",
      body: "The day docket PDF shows everything that was logged for that day on that job.\n\n| On the docket | Where it comes from |\n|---|---|\n| Machine used and hours | Log hours, after the prestart |\n| Work completed | What the operator writes under Work completed |\n| Attachments and float shifts | Attachments section, flat day rate or hourly rate |\n| Labour and travel hours | Labour and travel hours, travel at a labour or machine rate |\n| Client's own docket | Added by the operator, for cross-referencing |\n| Materials and charges | Custom charges added by the operator, turned on per job |\n| Company logo and colours | Uploaded in Settings > Organisations |\n\nEvery docket has its own number, and you can search the docket number in the Jobs menu.",
    },
    {
      id: "who-gets-the-docket-and-what-if-it-needs-changing",
      h2: "Who gets the docket, and what if it needs changing",
      body: "Day docket recipients are set up on the job, and each one is tagged as supervisor, engineer, office staff or other. Dockets only go to that job's recipient list, not to every contact for the client, so if a client has several jobs, each job's dockets only go to the right people.\n\nIf a docket needs changing, clear the day and void the day docket, then make the changes and create it again. The new docket is emailed to the recipients automatically, and the email explains that the old docket has been voided and this is the new docket for that day. More on recipients and branding is on the [branded day dockets](/features/logbook/day-dockets) page.",
    },
    {
      id: "sites-with-lots-of-machines-and-jobs-that-dont-need-dockets",
      h2: "Sites with lots of machines, and jobs that don't need dockets",
      body: "On hourly hire jobs billing out something like 10 different machines on one site, [master day dockets](/features/logbook/master-day-dockets) put every machine and hour on one docket for the day, created by the admin.\n\nIf a job doesn't need day dockets, turn on No supervisor sign off required in that job's setup. Operators can still do their prestarts and log their hours, they just won't create a day docket.",
    },
    {
      id: "from-the-docket-to-the-invoice",
      h2: "From the docket to the invoice",
      body: "Once the docket is signed, the hours land on the [plant hire job](/features/jobs) ready to invoice. At the end of the month, open the job, click Create invoice, click Add line item, pick the date range and click Select all. The invoice lands in Xero, MYOB or QuickBooks as a draft, with the day dockets attached for Xero and QuickBooks. See [plant hire invoicing at the end of the month](/plant-hire/end-of-month-invoicing).\n\nFor a plain guide to what a plant hire docket is, read [what is a plant hire docket](/blog/what-is-plant-hire-docket-australia-2026). Wet hire dockets are one part of how CivDocs works for [plant hire companies](/plant-hire).",
    },
  ],
  faqs: [
    {
      question: "What is a wet hire docket?",
      answer: "A wet hire docket records the work done on a day when a machine goes out with an operator and the client is charged for the hours. In CivDocs it's a branded PDF day docket created from the operator's logbook after supervisor sign-off, showing the machine and its hours, labour and travel, attachments, and materials and charges.",
    },
    {
      question: "How does the supervisor sign the docket if he's not on site?",
      answer: "Once the day's prestart, hours, attachments and materials and charges are in, the operator taps the purple Supervisor sign-off button. They can hand the phone to the supervisor on site, or send the sign-off to him by SMS or email if he's off site.",
    },
    {
      question: "Who receives the wet hire day docket?",
      answer: "The day docket is emailed automatically to whoever is listed as a day docket recipient in the job setup. Each recipient is tagged as supervisor, engineer, office staff or other, and dockets only go to that job's list, not every contact for the client.",
    },
    {
      question: "Can the operator add the client's own docket number?",
      answer: "Yes. The operator can add the client's own docket, and it shows on your day docket as well, which is handy for cross-referencing when a client queries the hours.",
    },
    {
      question: "Does the wet hire docket app work offline?",
      answer: "No. The logbook needs reception and doesn't work offline. Operators need phone signal or a connection on site to log their day and create the docket.",
    },
    {
      question: "What happens if a docket is wrong?",
      answer: "Clear the day and void the day docket, then make the changes and create it again. The new docket is emailed to the recipients automatically, with a note that the old docket has been voided.",
    },
  ],
  cta: {
    h2: "Swap the paper docket book for a wet hire docket app",
    body: "Start a 14 day free trial and create your next wet hire day docket from the operator's phone. Or book a call and we'll walk you through it.",
  },
  dateModified: '2026-12-24',
};
