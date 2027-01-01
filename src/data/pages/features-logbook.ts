import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbook: ContentPageData = {
  slug: "logbook",
  route: "/features/logbook",
  title: "Plant Hire Logbook App: Digital Logbooks and Day Dockets | CivDocs",
  description: "The CivDocs plant hire logbook replaces the paper docket book. Operators log prestarts, hours, attachments and charges on their phone, get supervisor sign-off and create a branded day docket.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Logbook" },
  ],
  h1: "Digital plant hire logbook for wet hire and hourly hire jobs",
  topAnswer: "The CivDocs logbook is a digital plant hire logbook for wet hire and hourly hire work. Operators do their prestart, log hours, attachments, labour, travel and charges on their phone, get the supervisor to sign off, then create a branded PDF day docket that is emailed to the job's recipients.",
  audience: "For Australian plant hire companies and civil contractors doing wet hire and hourly hire.",
  proof: {
    text: "\"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"",
    attribution: "Morgan, Fogarty Earthmoving",
  },
  screenshot: {
    src: "/images/device/m-logbook-day.webp",
    alt: "CivDocs logbook on a phone with a completed prestart, 9.5 hours logged and a UTS attachment added",
    caption: "CivDocs logbook on a phone with a completed prestart, 9.5 hours logged and a UTS attachment added",
    width: 940,
    height: 2000,
    device: "phone",
  },
  sections: [
    {
      id: "what-the-paper-docket-book-was-costing-you",
      h2: "What the paper docket book was costing you",
      body: "CivDocs puts every operator's logbook on the phone, so admins can see hours, attachments and charges without chasing a paper docket book.\n\nOperators used paper docket books. At the end of the day someone tore out the carbon copy, and at the end of the month the office collected everyone's books and added up machine hours, attachments and float fees by hand, hoping nothing got missed. A lot of the time things did get missed. Admins couldn't see anyone's logbook because it was sitting in a paper book in the cab, so working out who worked where and when meant chasing photos of dockets.\n\nThe CivDocs logbook puts all of that on the operator's phone. Admins have access to every logbook at all times, so instead of chasing a photo of a docket book, they open the app and see what's been going on that week in two seconds. When an operator does a prestart and flags a fault, the owner is notified straight away, so it gets fixed before it turns into a major drama.",
    },
    {
      id: "how-the-logbook-works-step-by-step",
      h2: "How the logbook works, step by step",
      body: "Each day in the logbook follows the same order, from the prestart through to the day docket.\n\n**1. Prestart.** There are two buttons: Add prestart and Log labour hours. If the operator is in a machine and you're charging wet hire rates, they tap Add prestart and do their prestart on the machine. People who aren't on a machine can tap Log labour hours instead.\n\n**2. Log hours.** After the prestart the operator taps Log hours, picks the times for the day and puts their breaks in. [Custom rates](/features/logbook/overtime-and-rate-types) can be set up, such as overtime, triple time, night shifts and inclement weather, so the day is charged correctly. What they write under Work completed is what appears on the day docket.\n\n**3. Attachments.** If they used an attachment, they add it next. Attachments are chargeable items like GPS, a UTS (robotic total station) or hammers, and each one can be charged at a flat rate for the day or an hourly rate. For example, an operator can log 4 hours on the hammer and it rolls onto the day docket at the attachment's rate. Float shifts are also added from the attachments section.\n\n**4. Labour and travel hours.** Operators can add labour hours and travel hours. Travel can be charged at either a labour rate or a machine rate.\n\n**5. Client's docket.** They can add the client's own docket. It shows on your day docket as well, which is handy for cross-referencing when a client queries the hours.\n\n**6. Materials and charges.** Custom materials and charges, as descriptive as you want. The operator puts them down and you charge them on to the client. Examples: a load of topsoil at $200, or for a kerb crew, 30 metres of kerb at $100 a metre ($3,000). Materials and charges are turned on per job, and the operator can attach documents to them.\n\n**7. Supervisor sign-off.** Once the prestart, hours, attachments and materials and charges are in, a purple Supervisor sign-off button pops up. The operator can hand the phone to the supervisor to sign off on everything, or send it to the supervisor by SMS or email if he's off site. More on [supervisor sign-off by SMS or email](/features/logbook/supervisor-sign-off).\n\n**8. Create the day docket.** After sign-off the operator taps Create day docket and gets a preview first. Once they're happy, it creates a PDF with the company's logo and all the information: the machine used and the hours it was used for, labour and travel, attachments, and materials and charges. The day docket is emailed automatically to whoever is listed as a day docket recipient in the job setup. See [branded day dockets](/features/logbook/day-dockets) for how recipients, branding and voided dockets work.",
      screenshot: {
        src: "/images/device/m-day-docket-preview.webp",
        alt: "CivDocs day docket preview on a phone showing machine hours, labour, attachments and the supervisor's signature",
        caption: "CivDocs day docket preview on a phone showing machine hours, labour, attachments and the supervisor's signature",
        width: 940,
        height: 2000,
        device: "phone",
      },
    },
    {
      id: "more-than-one-job-in-a-day",
      h2: "More than one job in a day",
      body: "An operator can split their day across up to 10 jobs. They tap Add job 2, Add job 3 and so on, then choose to use the same prestart as their first job, add a different prestart if they're on a different machine, or log labour hours only. Each job gets its own hours, so the right client is charged for the right time.",
    },
    {
      id: "where-the-logbook-hours-go-next",
      h2: "Where the logbook hours go next",
      body: "**Onto the job.** Opening a [plant hire job](/features/jobs) shows everything logged on it through the logbook: machine hours used, attachments, labour hours, materials and charges, fuel levy and allowances paid, with the total revenue for the job at the bottom. Rates come from the client the job is linked to, so if a grader normally charges $160 an hour but Client B is charged $180, CivDocs charges $180 on Client B's jobs.\n\n**Onto the invoice.** From the job, Create invoice and Add line item pull through everything from the logbook: machines, hours, travel, attachments and the rest. Filter by date for end-of-month invoicing and it grabs every chargeable item on that job in that time frame. See [construction invoicing from dockets](/features/invoicing).\n\n**Into payroll.** Once the supervisor signs off, the hours are sent to Xero or QuickBooks payroll. There's also a setting to send hours through even without a sign-off. See [payroll sync from site hours](/features/payroll).",
    },
    {
      id: "jobs-that-don-t-need-day-dockets",
      h2: "Jobs that don't need day dockets",
      body: "If a job doesn't need day dockets, turn on No supervisor sign off required in that job's setup. Operators can still do their prestarts and log their hours, they just won't create a day docket. It's set per job, so you can keep dockets on for clients who want them and turn them off where they aren't needed.",
    },
    {
      id: "big-sites-master-day-dockets",
      h2: "Big sites: master day dockets",
      body: "For hourly hire jobs billing out something like 10 different machines on one site, master day dockets are an extension of the normal day docket. Master dockets are turned on per job by an admin. Each operator just does their prestart and logs their hours, with no supervisor signature each. At the end of the day the admin creates one master day docket with every machine that's been prestarted and every hour logged sitting there ready to add. The admin can adjust anything and add attachments, materials and charges, float fees and more. Once signed off, it's emailed to the job's day docket recipients, and a whole month of master dockets can be selected and invoiced in one go. More on [master day dockets](/features/logbook/master-day-dockets).",
      screenshot: {
        src: "/images/pages/features-logbook-day-dockets-detail.webp",
        alt: "Signed master day docket MD-0002 showing machine and labour lines, a UTS attachment, a texted link supervisor signature, and a View PDF button",
        caption: "A signed master day docket with machine, labour and attachment lines, ready to view as a PDF.",
        width: 1440,
        height: 804,
      },
    },
    {
      id: "logbook-overview-for-admins",
      h2: "Logbook overview for admins",
      body: "The logbook overview is for admins only. Supervisors and employees can't access it. From there an admin can go into any employee's logbook and see exactly what they've been doing, the same as the logbook view, and can make changes, do prestarts and do day dockets. If an employee put in the wrong hours, the admin goes in, changes the hours, then sends the supervisor sign-off link back to the supervisor to sign off again.\n\n- **No data flag:** if an employee hasn't created anything for a day, a big red flag says there's no data created that day. The admin can create it if they need to.\n- **No supervisor sign-off flag:** days still waiting on sign-off are flagged, and the admin can send the supervisor sign-off by SMS or email from there.\n- **Payroll sync:** if anything goes wrong with the automatic sync, the admin can scroll to the bottom on that employee and click the sync button, which pushes all the hours through. This works for Xero, QuickBooks and MYOB.\n- **Week or day overview:** one tap makes a PDF showing where that employee was for the week or day, what hours they did, what machines they were on and what attachments they used. Handy for people doing payroll who aren't using the CivDocs payroll connection.",
    },
    {
      id: "making-changes-to-a-day",
      h2: "Making changes to a day",
      body: "If a docket or a day needs changing, clear the day and void the day docket, then come back and make the changes. If the docket is redone, the new one is emailed to the recipients automatically, and the email explains that the old docket has been voided and this is the new docket for that day.",
    },
    {
      id: "what-customers-say",
      h2: "What customers say",
      body: "> \"Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.\"\n>\n> Morgan, Fogarty Earthmoving\n\n> \"CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.\"\n>\n> Ryan, Campbell Earthmoving",
    },
    {
      id: "built-for-plant-hire-part-of-the-whole-business",
      h2: "Built for plant hire, part of the whole business",
      body: "The logbook is the starting point for [plant hire companies](/plant-hire) doing wet hire across clients' jobs. It's also used by earthmoving, excavation, grader hire, concreting and piling businesses that charge by the hour. For a plain guide to what software like this does, read [plant hire logbook software in Australia](/blog/plant-hire-logbook-software-australia), or see how CivDocs compares with other options on the [comparison pages](/compare).",
    },
  ],
  faqs: [
    {
      question: "How does the supervisor sign off if he's not on site?",
      answer: "Once the day's prestart, hours, attachments and materials and charges are in, the operator taps the purple Supervisor sign-off button. They can hand the phone to the supervisor on site, or send the sign-off to him by SMS or email if he's off site.",
    },
    {
      question: "Can an operator log more than one job in a day?",
      answer: "Yes. An operator can split their day across up to 10 jobs. For each extra job they can use the same prestart, add a different prestart if they're on a different machine, or log labour hours only.",
    },
    {
      question: "Can admins see and fix an employee's logbook?",
      answer: "Yes. Admins can open any employee's logbook from the logbook overview, which is for admins only. They can change hours, do prestarts and day dockets, and send the supervisor sign-off link again. Days with no data and days waiting on sign-off are flagged.",
    },
    {
      question: "What happens to logbook hours after sign-off?",
      answer: "The hours land on the job ready to invoice, and once the supervisor signs off they are sent to payroll in Xero or QuickBooks. There's also a setting to send hours through without a sign-off.",
    },
    {
      question: "How do we change a day after the docket is created?",
      answer: "Clear the day and void the day docket, then make the changes and create it again. The new docket is emailed to the job's recipients with a note that the old one has been voided.",
    },
  ],
  cta: {
    h2: "Put the paper docket book away",
    body: "Start a 14 day free trial and run your next day's logbook, sign-off and day docket in CivDocs. Or book a call and we'll walk you through it.",
  },
  relatedLinks: [
    {
      href: "/features/logbook/day-dockets",
      title: "Day dockets",
      text: "Branded PDF day dockets emailed automatically to each job's own recipient list.",
    },
    {
      href: "/features/logbook/custom-day-dockets",
      title: "Custom day dockets",
      text: "Customisable day dockets branded with your uploaded logo and company colours.",
    },
    {
      href: "/features/logbook/electronic-day-dockets",
      title: "Electronic day dockets",
      text: "Electronic day docket app from the phone logbook and SMS sign-off to a branded PDF.",
    },
    {
      href: "/features/logbook/overtime-and-rate-types",
      title: "Overtime and rate types",
      text: "Custom rates such as overtime, triple time, night shifts and inclement weather, so each day is charged correctly.",
    },
    {
      href: "/features/logbook/admin-logbook-overview",
      title: "Admin logbook overview",
      text: "Admins can open any employee's logbook, fix wrong hours and spot days with no data or no sign-off.",
    },
  ],
  dateModified: '2027-01-01',
};
