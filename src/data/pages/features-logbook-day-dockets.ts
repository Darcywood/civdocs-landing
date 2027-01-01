import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookDayDockets: ContentPageData = {
  slug: "day-dockets",
  route: "/features/logbook/day-dockets",
  title: "Digital Day Dockets: Branded PDFs Emailed to Each Job | CivDocs",
  description: "CivDocs creates branded PDF day dockets from the plant hire logbook and emails them automatically to each job's own recipient list. Voided dockets are re-sent with an explanation.",
  breadcrumb: [
    { name: "CivDocs", href: "/" },
    { name: "Features" },
    { name: "Logbook", href: "/features/logbook" },
    { name: "Day dockets" },
  ],
  h1: "Branded PDF day dockets, emailed to the right people on each job",
  topAnswer: "CivDocs day dockets are customisable, branded PDF dockets created from the plant hire logbook or as master day dockets. Each docket is emailed automatically to the people listed as day docket recipients on that job, so supervisors, engineers and office staff get a copy without anyone chasing paper.",
  audience: "For Australian plant hire companies and civil contractors that send day dockets to clients and site staff.",
  screenshot: {
    src: "/images/device/m-day-docket-preview.webp",
    alt: "CivDocs branded PDF day docket on a phone, ready to be emailed to the job's recipients",
    caption: "CivDocs branded PDF day docket on a phone, ready to be emailed to the job's recipients",
    width: 940,
    height: 2000,
    device: "phone",
  },
  proof: {
    text: "\"End of month invoicing takes 20 minutes, not half a day.\"",
    attribution: "Harry, HLM Earthworks",
  },
  sections: [
    {
      id: "where-day-dockets-come-from",
      h2: "Where day dockets come from",
      body: "There's no separate Day Dockets button in CivDocs. Dockets are created from the plant hire [logbook](/features/logbook), or as master day dockets for sites with lots of machines. The docket shows everything put on that plant hire logbook day.\n\nIn the logbook, the operator does their prestart, logs hours and work completed, adds attachments, labour and travel, the client's own docket, and materials and charges, then gets the supervisor to sign off on the phone or by SMS or email. After sign-off they tap Create day docket. They get a preview first, and once they're happy it creates a PDF with the company's logo and:\n\n- the machine used and the hours it was used for\n- labour and travel\n- attachments\n- materials and charges\n- the client's own docket, if the operator added it, for cross-referencing\n\nThe idea is simple: branded dockets in the right inbox before the boys are home.",
      screenshot: {
        src: "/images/device/d-day-dockets-list.webp",
        alt: "CivDocs Day Dockets list for a plant hire job showing docket numbers, machines, hours and revenue",
        caption: "CivDocs Day Dockets list for a plant hire job showing docket numbers, machines, hours and revenue",
        width: 1600,
        height: 1064,
        device: "desktop",
      },
    },
    {
      id: "who-gets-the-docket",
      h2: "Who gets the docket",
      body: "Day docket recipients are set up on the job. Whenever a docket is created for that job, it's emailed to them automatically.\n\n- Each recipient is tagged as supervisor, engineer, office staff or other.\n- Add as many email addresses as you want.\n- Dockets only go to the job's recipient list, not to every contact for the client.\n- If a client has several jobs, each job's data only goes to the right people on that job.\n\nThat matters when a head contractor's engineer wants every docket for one site, but not the dockets from the client's other jobs across town.",
    },
    {
      id: "branded-with-your-logo-and-colours",
      h2: "Custom day dockets, branded with your logo and colours",
      body: "Upload your logo in Settings > Organisations (scroll to the bottom). Dockets are then branded with your logo and company colours.\n\nIf you trade under more than one name, add another logo and company name in the same place and assign it to a client. Documents for that client use that logo and name, so each trading name sends out its own branded dockets.\n\nYou can also set up your own [materials and charges](/features/jobs/materials-and-charges) and [rate types](/features/logbook/overtime-and-rate-types), and they go onto the docket for the supervisor to sign. More on [custom day dockets](/features/logbook/custom-day-dockets).",
    },
    {
      id: "master-day-dockets-for-big-hourly-hire-sites",
      h2: "Master day dockets for big hourly hire sites",
      body: "Master day dockets put every machine and hour from a big hourly hire site onto one docket for the client.\n\nOn big hourly hire sites, everything used to be jotted down with pen and paper, then someone tried to remember which machines worked, who worked, and what materials were delivered. Things always got missed.\n\nWith master day dockets, turned on per job by an admin, each operator just does their prestart and logs their hours. At the end of the day the admin creates one docket for the whole site, with every machine prestarted and every hour logged ready to add. The admin can adjust anything and add attachments, materials and charges and float fees. Truck tracking loads with a material selected have their cost applied to that day's master docket automatically. The admin signs it off or sends it to the supervisor for approval, and once signed off it's emailed automatically to the job's day docket recipients. The client gets one clean docket with everything that happened on site.",
    },
    {
      id: "voiding-and-redoing-a-docket",
      h2: "Voiding and redoing a docket",
      body: "If a docket or a day needs changing, clear the day and void the day docket, then come back and make the changes. If a docket is voided and redone, the new one is emailed to the recipients automatically. The email explains that the old docket has been voided and this is the new docket for that day, so nobody is left holding an old copy and wondering which one counts.",
    },
    {
      id: "finding-a-docket-later",
      h2: "Finding a docket later",
      body: "Every docket has its own number. Search the docket number in the Jobs menu to find it. When the job is invoiced, each invoice line shows the docket number in the description, so the office and the client can match lines back to dockets. See [construction invoicing from dockets](/features/invoicing).",
    },
    {
      id: "jobs-that-don-t-need-dockets",
      h2: "Jobs that don't need dockets",
      body: "If a job doesn't need day dockets, turn on No supervisor sign off required in that job's setup. Operators can still do their prestarts and log their hours, they just won't create a day docket. It's set per job.",
    },
    {
      id: "from-docket-to-invoice",
      h2: "From docket to invoice",
      body: "Signed dockets land on the job ready to invoice. At the end of the month, pick the date range, click Select all, and every logbook day, material, charge and float on the job comes in. The invoice lands as a draft in Xero, MYOB or QuickBooks, and for Xero and QuickBooks the day dockets are attached to the invoice. Harry at HLM Earthworks says end of month invoicing takes 20 minutes, not half a day.\n\n> \"End of month invoicing takes 20 minutes, not half a day.\"\n>\n> Harry, HLM Earthworks",
    },
    {
      id: "learn-more",
      h2: "Learn more",
      body: "Day dockets are part of CivDocs for [plant hire companies](/plant-hire). For background on what a plant hire docket is and what goes on one, read [what is a plant hire docket](/blog/what-is-plant-hire-docket-australia-2026).",
    },
  ],
  faqs: [
    {
      question: "Who receives a CivDocs day docket?",
      answer: "The people set up as day docket recipients on that job. Each recipient is tagged as supervisor, engineer, office staff or other, and you can add as many email addresses as you want. Dockets only go to that job's list, not to every contact for the client.",
    },
    {
      question: "Are day dockets branded with our logo?",
      answer: "Yes. Upload your logo in Settings > Organisations and dockets are branded with your logo and company colours. If you trade under more than one name, you can assign a different logo and company name to each client.",
    },
    {
      question: "Are CivDocs day dockets customisable?",
      answer: "Yes. Upload your logo in Settings > Organisations and dockets carry your logo and company colours, and each client can have its own trading name and logo. You also set up your own materials, charges and rate types, which go onto the docket. See [custom day dockets](/features/logbook/custom-day-dockets).",
    },
    {
      question: "What happens if a day docket is wrong?",
      answer: "Clear the day and void the day docket, then make the changes and create it again. The new docket is emailed to the recipients automatically, and the email explains that the old docket has been voided and this is the new one for that day.",
    },
    {
      question: "How do we find an old day docket?",
      answer: "Every docket has its own number. Search the docket number in the Jobs menu. Invoice lines also show the docket number in the description.",
    },
    {
      question: "Can the client's own docket go on our day docket?",
      answer: "Yes. In the logbook the operator can add the client's own docket, and it shows on your day docket as well, which is good for cross-referencing.",
    },
  ],
  cta: {
    h2: "Get every docket to the right inbox",
    body: "Start a 14 day free trial and send your first branded day docket from the logbook. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    {
      href: '/free-tools/templates/plant-hire-day-docket',
      title: 'Free plant hire day docket template',
      text: 'A blank day docket for wet and dry hire, as a PDF or Excel file.',
    },
    {
      href: '/case-studies/elev8-earthworks',
      title: 'Customer story',
      text: 'How Elev8 Earthworks moved off paper docket books into Xero.',
    },
    {
      href: '/case-studies/jal-civil-earthworks',
      title: 'Customer story',
      text: 'How JAL Civil Earthworks moved prestarts and day dockets off paper.',
    },
    {
      href: '/best/plant-hire-docket-app-australia',
      title: 'Best plant hire docket app in Australia',
      text: 'Comparing plant hire software? See digital docket apps used by Australian fleets.',
    },
    {
      href: '/features/logbook/custom-day-dockets',
      title: 'Custom day dockets with your logo',
    },
    {
      href: '/features/logbook/electronic-day-dockets',
      title: 'Electronic day docket app',
    },
    {
      href: '/plant-hire/day-docket-books',
      title: 'Day docket books and templates',
    },
  ],
  dateModified: '2027-01-01',
};
