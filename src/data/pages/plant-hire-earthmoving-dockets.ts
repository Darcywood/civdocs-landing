import type { ContentPageData } from '@/data/pages/types';

export const plantHireEarthmovingDockets: ContentPageData = {
  slug: 'earthmoving-dockets',
  route: '/plant-hire/earthmoving-dockets',
  title: 'Earthmoving Docket App: Digital Day Dockets for Excavators and Dozers | CivDocs',
  description:
    'Earthmoving dockets for Australian excavation and earthmoving businesses. Log excavator, dozer and loader hours, attachments, floats and materials, get supervisor sign-off, and send a branded day docket with your logo.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Plant hire', href: '/plant-hire' },
    { name: 'Earthmoving dockets' },
  ],
  h1: 'Earthmoving dockets without the docket book',
  audience:
    'For Australian earthmoving and excavation businesses, and plant hire companies hiring out excavators, dozers, loaders, rollers and graders.',
  topAnswer:
    "An earthmoving docket is the daily record of what a machine did on a client's site: the machine, the operator, the hours, any attachments like a hammer or GPS, float moves, materials and the supervisor's signature. It's what the client checks before paying the invoice.\n\nIn CivDocs, the operator records all of that in the logbook on their phone. After the supervisor signs off, on the phone or by SMS or email, the operator creates a branded PDF day docket with your logo, and it's emailed automatically to the day docket recipients on that job.",
  screenshot: {
    src: '/images/device/m-logbook-day.webp',
    alt: 'CivDocs logbook on a phone with a completed prestart, hours logged and an attachment added',
    caption: 'CivDocs logbook on a phone with a completed prestart, hours logged and an attachment added',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'where-earthmoving-docket-books-fall-down',
      h2: 'Where earthmoving docket books fall down',
      body: "Earthmoving crews move between sites, swap attachments and float machines in and out. On paper, that's where charges go missing:\n\n- dockets left in the ute, on site or handed in late\n- hammer, GPS or UTS hours not written down\n- float moves between jobs forgotten\n- machine hours and operator labour hours mixed up when they're charged separately\n- the office typing dockets up at the end of the month\n- clients querying invoices because the dockets weren't attached",
    },
    {
      id: 'what-an-earthmoving-docket-should-show',
      h2: 'What an earthmoving docket should show',
      body: "- docket number and date\n- client, job or site, and the client's own docket number if they use one\n- machine, asset or fleet number, and the operator\n- start, finish, break and total hours\n- attachments used, like a hammer, auger, GPS or UTS\n- float shifts\n- labour and travel hours\n- materials and charges, like loads of topsoil or spoil\n- work completed\n- supervisor sign-off",
    },
    {
      id: 'how-earthmoving-dockets-work-in-civdocs',
      h2: 'How earthmoving dockets work in CivDocs',
      body: "1. **Prestart.** The operator does the prestart on the machine and picks the job.\n2. **Log hours.** They log the day's times and breaks. What they write under work completed is what appears on the day docket.\n3. **Attachments.** Hammers, augers, GPS and UTS are added in the logbook. Each can be charged at a flat rate for the day or an hourly rate, and rolls onto the day docket, the job and the invoice.\n4. **Float shifts.** Float shifts are added from the attachments section. When a machine moves between jobs, CivDocs can flag it to the operator when they log their hours and ask if they want to add a float.\n5. **Labour and travel.** Labour hours are added separately from machine hours, and travel can be charged at a labour rate or a machine rate.\n6. **Client's docket.** The operator can add the client's own docket, which shows on your day docket for cross-referencing.\n7. **Materials and charges.** Your own materials and charges, charged per tonne, per item, per load or however you charge.\n8. **Supervisor sign-off.** On the phone, or by SMS or email if the supervisor is off site.\n9. **Create day docket.** The operator checks the preview, and CivDocs creates a PDF with your company's logo showing the machine and its hours, labour and travel, attachments, and materials and charges.\n\nAn operator can split their day across up to 10 jobs, so each client is charged for the right time.",
      screenshot: {
        src: '/images/device/m-day-docket-preview.webp',
        alt: 'CivDocs day docket preview on a phone showing machine hours, labour, attachments and the supervisor\'s signature',
        caption: 'CivDocs day docket preview on a phone showing machine hours, labour, attachments and the supervisor\'s signature',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'your-logo-on-every-earthmoving-docket',
      h2: 'Your logo on every earthmoving docket',
      body: 'Upload your logo in **Settings > Organisations** and your day dockets are branded with your logo and company colours. If you trade under more than one name, for example an earthmoving business and a separate plant hire name, add another logo and company name and assign it to a client. See [custom day dockets](/features/logbook/custom-day-dockets).',
    },
    {
      id: 'machine-hours-and-labour-hours-kept-separate',
      h2: 'Machine hours and labour hours kept separate',
      body: '[Dirt Tech NT](/case-studies/dirt-tech-nt) runs a dozer and earthmoving fleet in the Northern Territory and charges hourly wet hire for the machine and hourly labour separately. Before CivDocs they used paper dockets, and the biggest headache was remembering what hours the dozers had done. With CivDocs, digital day dockets keep machine hours and operator labour hours separate, so wet hire billing matches what the dozers actually worked.',
    },
    {
      id: 'big-sites-one-docket-for-every-machine',
      h2: 'Big sites: one docket for every machine',
      body: "On hourly hire sites with lots of machines, [master day dockets](/features/logbook/master-day-dockets) put every machine and hour onto one docket for the day. Each operator does their prestart and logs their hours. At the end of the day the admin creates one docket with every machine and hour ready to add, adjusts anything, and adds attachments, materials and charges and float fees. Truck tracking loads with a material selected have their cost applied to that day's master docket automatically. The admin signs it off or sends it to the supervisor, and once signed off it's emailed to the job's recipients.\n\nFor truck loads counted by number plate, see [earthmoving truck loads](/industries/earthmoving/truck-loads).",
    },
    {
      id: 'from-earthmoving-docket-to-invoice',
      h2: 'From earthmoving docket to invoice',
      body: "Signed dockets land on the job ready to invoice. At the end of the month, click **Create invoice** on the job, pick the client, filter by date range and click **Select all**. The invoice syncs to Xero, MYOB or QuickBooks as a draft, and each line shows the docket number. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support docket attachments. See [earthmoving invoicing](/plant-hire/earthmoving-invoicing-software).\n\nOnce the supervisor signs off, the operator's hours go to payroll, and CivDocs handles EBA and CFMEU allowances automatically.",
    },
  ],
  faqs: [
    {
      question: 'What is an earthmoving docket?',
      answer:
        "An earthmoving docket is the daily record of work done by a machine on a client's site, such as an excavator, dozer or loader. It shows the machine, operator, hours, attachments, float moves, materials and the supervisor's sign-off, and it's used to back up the invoice.",
    },
    {
      question: 'Can earthmoving operators record attachments like hammers and GPS on the docket?',
      answer:
        'Yes. Operators add attachments in the logbook each time they use them. Each attachment can be charged at a flat daily rate or an hourly rate, and it rolls onto the day docket, the job and the invoice.',
    },
    {
      question: 'Can our earthmoving dockets have our logo on them?',
      answer:
        'Yes. Upload your logo in Settings > Organisations and day dockets are branded with your logo and company colours. Businesses with more than one trading name can assign a different logo and company name to each client.',
    },
    {
      question: 'Can machine hours and operator labour hours be shown separately?',
      answer:
        'Yes. In the logbook, machine hours are logged after the prestart and labour hours are added separately. The day docket shows the machine used and the hours it was used for, plus labour and travel.',
    },
    {
      question: 'Can one docket cover several machines on the same earthmoving site?',
      answer:
        'Yes. With master day dockets turned on for the job, the admin creates one docket at the end of the day with every machine and hour logged on site, then signs it off or sends it to the supervisor.',
    },
    {
      question: 'Is there a free earthmoving docket template?',
      answer:
        'Yes. The free [plant hire day docket template](/free-tools/templates/plant-hire-day-docket) works for earthmoving and excavation day dockets, for wet or dry hire, as a PDF or Excel file.',
    },
  ],
  cta: {
    h2: 'Get every earthmoving docket signed and sent',
    body: "Start a 14 day free trial and create your first branded earthmoving docket from the logbook. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    { href: '/industries/earthmoving', title: 'Earthmoving software' },
    { href: '/plant-hire/earthmoving-equipment-hire-software', title: 'Earthmoving equipment hire software' },
    { href: '/plant-hire/earthmoving-invoicing-software', title: 'Earthmoving invoicing software' },
    {
      href: '/blog/excavator-hire-business-dockets-attachments',
      title: 'Recording dockets and attachments for excavator hire',
    },
    { href: '/features/logbook/custom-day-dockets', title: 'Custom day dockets with your logo' },
    { href: '/plant-hire/wet-hire-dockets', title: 'Wet hire dockets' },
    { href: '/features/plant-and-equipment/attachments', title: 'Attachments' },
  ],
  dateModified: '2027-01-01',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.civdocs.com.au/plant-hire/earthmoving-dockets#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CivDocs', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Plant Hire', item: 'https://www.civdocs.com.au/plant-hire' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Earthmoving dockets',
            item: 'https://www.civdocs.com.au/plant-hire/earthmoving-dockets',
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.civdocs.com.au/plant-hire/earthmoving-dockets#webpage',
        url: 'https://www.civdocs.com.au/plant-hire/earthmoving-dockets',
        name: 'Earthmoving Docket App: Digital Day Dockets for Excavators and Dozers | CivDocs',
        description:
          'Earthmoving dockets for Australian excavation and earthmoving businesses. Log excavator, dozer and loader hours, attachments, floats and materials, get supervisor sign-off, and send a branded day docket with your logo.',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        inLanguage: 'en-AU',
        isPartOf: { '@id': 'https://www.civdocs.com.au/#website' },
        about: { '@id': 'https://www.civdocs.com.au/#software' },
        breadcrumb: { '@id': 'https://www.civdocs.com.au/plant-hire/earthmoving-dockets#breadcrumb' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.civdocs.com.au/plant-hire/earthmoving-dockets#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is an earthmoving docket?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "An earthmoving docket is the daily record of work done by a machine on a client's site, such as an excavator, dozer or loader. It shows the machine, operator, hours, attachments, float moves, materials and the supervisor's sign-off, and it's used to back up the invoice.",
            },
          },
          {
            '@type': 'Question',
            name: 'Can earthmoving operators record attachments like hammers and GPS on the docket?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Operators add attachments in the logbook each time they use them. Each attachment can be charged at a flat daily rate or an hourly rate, and it rolls onto the day docket, the job and the invoice.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can our earthmoving dockets have our logo on them?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Upload your logo in Settings > Organisations and day dockets are branded with your logo and company colours. Businesses with more than one trading name can assign a different logo and company name to each client.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can machine hours and operator labour hours be shown separately?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. In the logbook, machine hours are logged after the prestart and labour hours are added separately. The day docket shows the machine used and the hours it was used for, plus labour and travel.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can one docket cover several machines on the same earthmoving site?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. With master day dockets turned on for the job, the admin creates one docket at the end of the day with every machine and hour logged on site, then signs it off or sends it to the supervisor.',
            },
          },
          {
            '@type': 'Question',
            name: 'Is there a free earthmoving docket template?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. The free plant hire day docket template works for earthmoving and excavation day dockets, for wet or dry hire, as a PDF or Excel file.',
            },
          },
        ],
      },
    ],
  },
};
