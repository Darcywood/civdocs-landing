import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookElectronicDayDockets: ContentPageData = {
  slug: 'electronic-day-dockets',
  route: '/features/logbook/electronic-day-dockets',
  title: 'Electronic Day Docket App Australia: Digital Day Dockets on Your Phone | CivDocs',
  description:
    'CivDocs is an electronic day docket app for Australian plant hire and civil businesses. Operators log the day on their phone, supervisors sign on screen or by SMS, and a branded PDF docket with your logo is emailed to each job and synced to invoicing.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Logbook', href: '/features/logbook' },
    { name: 'Electronic day dockets' },
  ],
  h1: 'Electronic day docket app for Australian plant hire and civil businesses',
  audience:
    'For plant hire companies, earthmoving businesses and civil contractors moving day dockets off paper and into one app.',
  topAnswer:
    "An electronic day docket is a day docket filled in, signed and sent digitally instead of written in a carbon copy book. CivDocs is an electronic day docket app built around the plant hire logbook. The operator does the prestart, logs the hours, attachments and charges on their phone, gets the supervisor to sign off on the phone or by SMS or email, and creates a branded PDF day docket with your logo. It's emailed automatically to the people on that job, and the signed docket is ready to invoice.",
  screenshot: {
    src: '/images/device/m-logbook-signoff.webp',
    alt: 'CivDocs supervisor sign-off on a phone, with options to sign on the phone or send by SMS or email',
    caption: 'CivDocs supervisor sign-off on a phone, with options to sign on the phone or send by SMS or email',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'what-to-look-for-in-an-electronic-docket-app',
      h2: 'What to look for in an electronic docket app',
      body: "When you're comparing docket apps, check whether each one covers the whole trip from site to invoice:\n\n| Check | How CivDocs does it |\n| --- | --- |\n| Filled in on the phone | Operators log the day in the plant hire logbook on their phone. |\n| Prestart linked to the day | The operator does the prestart before logging hours on the machine. |\n| Attachments, floats and charges | Added in the logbook and rolled onto the docket. |\n| Supervisor sign-off | On the phone, or by SMS or email if the supervisor is off site. |\n| Your logo | Upload your logo and dockets are branded with your logo and company colours. |\n| Sent to the client | Emailed automatically to the day docket recipients set on the job. |\n| Easy to find later | Every docket has its own number, searchable in the Jobs menu. |\n| Corrections | Void and redo, and the new docket is emailed with a note that the old one was voided. |\n| Invoicing | Signed dockets are invoiced from the job and synced as a draft to Xero, MYOB or QuickBooks. |\n| Payroll | Signed-off hours go to payroll, with EBA and CFMEU allowances handled automatically. |",
    },
    {
      id: 'how-an-electronic-day-docket-works-in-civdocs',
      h2: 'How an electronic day docket works in CivDocs',
      body: "There's no separate Day Dockets button. Dockets are created from the plant hire logbook, or as master day dockets for sites with lots of machines.\n\n1. The operator does the prestart, then logs hours and breaks, and writes the work completed.\n2. They add attachments, float shifts, labour and travel, the client's own docket, and materials and charges.\n3. The purple **Supervisor sign-off** button pops up. The operator hands the phone to the supervisor, or sends it by SMS or email.\n4. After sign-off they tap **Create day docket**, check the preview, and CivDocs creates a PDF with your logo.\n5. The docket is emailed automatically to the day docket recipients on the job, tagged as supervisor, engineer, office staff or other.\n\nAdmins can go into any employee's logbook, see what they've been doing, fix wrong hours and send the supervisor sign-off link back to be signed again. See [admin logbook overview](/features/logbook/admin-logbook-overview).",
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
      id: 'branded-electronic-dockets-with-your-logo',
      h2: 'Branded electronic dockets with your logo',
      body: "Electronic doesn't have to mean generic. Upload your logo in **Settings > Organisations** and your dockets are branded with your logo and company colours. If you trade under more than one name, add another logo and company name and assign it to a client. More on [custom day dockets](/features/logbook/custom-day-dockets).",
    },
    {
      id: 'one-electronic-docket-for-a-whole-site',
      h2: 'One electronic docket for a whole site',
      body: 'For hourly hire jobs billing out something like 10 machines on one site, [master day dockets](/features/logbook/master-day-dockets) put every machine and hour onto one docket. Operators just do their prestart and log their hours. At the end of the day the admin creates the master docket, adjusts anything, adds attachments, materials and charges and float fees, then signs it off or sends it to the supervisor.',
    },
    {
      id: 'from-electronic-docket-to-invoice',
      h2: 'From electronic docket to invoice',
      body: 'Signed dockets land on the job ready to invoice. Click **Create invoice**, pick the client from your accounting software\'s contact list, filter by date range and click **Select all**. The invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn\'t support docket attachments.\n\nOnce a logbook day or charge is invoiced, it\'s marked as invoiced, and if something is billed twice CivDocs flags it.\n\n> "Day dockets are perfect for what we do. The supervisor and the office get a copy at the end of each day, so everyone is on the same page."\n>\n> John Lynch, [JAL Civil Earthworks](/case-studies/jal-civil-earthworks)',
    },
    {
      id: 'comparing-docket-apps',
      h2: 'Comparing docket apps?',
      body: 'See [the best plant hire docket apps in Australia](/best/plant-hire-docket-app-australia) and [docket to invoice software](/best/docket-to-invoice-software-australia).',
    },
  ],
  faqs: [
    {
      question: 'What is an electronic day docket?',
      answer:
        "An electronic day docket is a day docket that's filled in, signed and sent digitally instead of written in a paper docket book. In CivDocs it's a branded PDF created from the operator's logbook after supervisor sign-off.",
    },
    {
      question: 'Does CivDocs work as a docket app on a phone?',
      answer:
        'Yes. Operators use the CivDocs logbook on their phone to do the prestart, log hours, add attachments and charges, get supervisor sign-off and create the day docket.',
    },
    {
      question: 'Can a supervisor sign an electronic docket remotely?',
      answer:
        'Yes. If the supervisor is off site, the operator can send the sign-off by SMS or email. Admins can see which days are still waiting and resend the link.',
    },
    {
      question: 'Are electronic day dockets emailed to the client?',
      answer:
        "Yes. Day docket recipients are set up on each job, and whenever a docket is created for that job it's emailed to them automatically.",
    },
    {
      question: 'Can electronic dockets carry our company logo?',
      answer:
        'Yes. Upload your logo in Settings > Organisations and dockets are branded with your logo and company colours.',
    },
    {
      question: 'Do electronic dockets sync to Xero, MYOB or QuickBooks?',
      answer:
        'Yes. Signed dockets are invoiced from the job, and the invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice.',
    },
  ],
  cta: {
    h2: 'Try electronic day dockets on your next job',
    body: "Start a 14 day free trial and send your first branded day docket from the logbook. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    { href: '/features/logbook/day-dockets', title: 'Branded day dockets' },
    { href: '/features/logbook', title: 'Digital plant hire logbook' },
    { href: '/features/logbook/supervisor-sign-off', title: 'Supervisor sign-off' },
    { href: '/features/logbook/custom-day-dockets', title: 'Custom day dockets with your logo' },
    { href: '/plant-hire/day-docket-books', title: 'Day docket books and templates' },
    { href: '/video-tutorials', title: 'Video tutorials' },
  ],
  dateModified: '2027-01-01',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.civdocs.com.au/features/logbook/electronic-day-dockets#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CivDocs', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Logbook', item: 'https://www.civdocs.com.au/features/logbook' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Electronic day dockets',
            item: 'https://www.civdocs.com.au/features/logbook/electronic-day-dockets',
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.civdocs.com.au/features/logbook/electronic-day-dockets#webpage',
        url: 'https://www.civdocs.com.au/features/logbook/electronic-day-dockets',
        name: 'Electronic Day Docket App Australia: Digital Day Dockets on Your Phone | CivDocs',
        description:
          'CivDocs is an electronic day docket app for Australian plant hire and civil businesses. Operators log the day on their phone, supervisors sign on screen or by SMS, and a branded PDF docket with your logo is emailed to each job and synced to invoicing.',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        inLanguage: 'en-AU',
        isPartOf: { '@id': 'https://www.civdocs.com.au/#website' },
        about: { '@id': 'https://www.civdocs.com.au/#software' },
        breadcrumb: { '@id': 'https://www.civdocs.com.au/features/logbook/electronic-day-dockets#breadcrumb' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.civdocs.com.au/features/logbook/electronic-day-dockets#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is an electronic day docket?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "An electronic day docket is a day docket that's filled in, signed and sent digitally instead of written in a paper docket book. In CivDocs it's a branded PDF created from the operator's logbook after supervisor sign-off.",
            },
          },
          {
            '@type': 'Question',
            name: 'Does CivDocs work as a docket app on a phone?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Operators use the CivDocs logbook on their phone to do the prestart, log hours, add attachments and charges, get supervisor sign-off and create the day docket.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can a supervisor sign an electronic docket remotely?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. If the supervisor is off site, the operator can send the sign-off by SMS or email. Admins can see which days are still waiting and resend the link.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are electronic day dockets emailed to the client?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. Day docket recipients are set up on each job, and whenever a docket is created for that job it's emailed to them automatically.",
            },
          },
          {
            '@type': 'Question',
            name: 'Can electronic dockets carry our company logo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Upload your logo in Settings > Organisations and dockets are branded with your logo and company colours.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do electronic dockets sync to Xero, MYOB or QuickBooks?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Signed dockets are invoiced from the job, and the invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice.',
            },
          },
        ],
      },
    ],
  },
};
