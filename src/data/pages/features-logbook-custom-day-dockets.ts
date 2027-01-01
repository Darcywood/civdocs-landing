import type { ContentPageData } from '@/data/pages/types';

export const featuresLogbookCustomDayDockets: ContentPageData = {
  slug: 'custom-day-dockets',
  route: '/features/logbook/custom-day-dockets',
  title: 'Custom Day Dockets with Your Logo and Company Colours | CivDocs',
  description:
    'Customisable day dockets for Australian plant hire and civil businesses. Upload your logo, send dockets in your company colours and trading name, and add your own materials, charges and rate types.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Features' },
    { name: 'Logbook', href: '/features/logbook' },
    { name: 'Custom day dockets' },
  ],
  h1: 'Custom day dockets with your logo, colours and charges',
  audience:
    'For Australian plant hire companies, earthmoving businesses and civil contractors that want every day docket to go out under their own name.',
  topAnswer:
    'CivDocs day dockets are customisable. Upload your company logo in Settings > Organisations and it appears on every day docket, along with your company colours. If you trade under more than one name, you can give each client its own logo and company name. You also set up your own materials, charges and rate types, and they go onto the docket for the supervisor to sign.',
  screenshot: {
    src: '/images/device/m-day-docket-preview.webp',
    alt: 'CivDocs day docket on a phone, with the company logo at the top right and the docket number beside it.',
    caption: 'CivDocs day docket on a phone, with the company logo at the top right and the docket number beside it.',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'how-to-put-your-logo-on-a-civdocs-day-docket',
      h2: 'How to put your logo on a CivDocs day docket',
      body: "It takes one upload:\n\n1. Go to **Settings > Organisations** and scroll to the bottom.\n2. Upload your company logo.\n3. That's it. Your dockets and documents are now branded with your logo and company colours.\n\nFrom then on, when an operator taps **Create day docket** at the end of the day, the PDF is created with your logo on it. The operator sees a preview first, so they can check the docket before it's created.",
    },
    {
      id: 'more-than-one-trading-name',
      h2: 'More than one trading name',
      body: "Some businesses run two names, like a plant hire arm and an earthmoving arm, or buy another business and keep its name for a while.\n\nIn CivDocs you can add another logo and company name in Settings > Organisations and assign it to a client. Documents for that client use that logo and name, so each trading name sends out its own branded dockets. You don't need a separate account for each name.",
    },
    {
      id: 'what-you-can-customise-on-a-day-docket',
      h2: 'What you can customise on a day docket',
      body: "| What | How it works in CivDocs |\n| --- | --- |\n| Company logo | Uploaded in Settings > Organisations. Appears on the day docket. |\n| Company colours | Dockets are branded with your logo and company colours. |\n| Trading name | Add another logo and company name and assign it to a client. |\n| Materials and charges | Fully customisable. Charge per tonne, per item, per load or however you charge, and the operator adds them in the logbook. |\n| Rate types | Custom rates such as overtime, triple time, night shifts and inclement weather, so the day is charged correctly. |\n| Attachments | Chargeable items like GPS, UTS or hammers, at a flat rate for the day or an hourly rate. |\n| Client's own docket | The operator can add the client's docket number, and it shows on your day docket for cross-referencing. |\n| Who gets the docket | Each job has its own day docket recipient list, tagged as supervisor, engineer, office staff or other. |\n| Jobs without dockets | Turn on **No supervisor sign off required** for a job and no day docket is created. Set per job. |",
    },
    {
      id: 'your-own-materials-charges-and-rates-on-the-docket',
      h2: 'Your own materials, charges and rates on the docket',
      body: "A printed docket book has a fixed set of boxes. In CivDocs you set up the materials and charges your business actually bills, as descriptive as you want. A load of topsoil, 30 metres of kerb, or pretty much anything else you charge on to the client.\n\nOnce materials and charges are turned on for a job, the operator gets an **Add materials and charges** button in the logbook, picks the item, enters the quantity and can attach documents. It goes onto that day's docket for the supervisor to sign, and onto the job for invoicing. See [materials and charges](/features/jobs/materials-and-charges).\n\nCustom rate types work the same way. Set up overtime, triple time, night shifts or inclement weather so the hours on the day are charged at the right rate. See [overtime and rate types](/features/logbook/overtime-and-rate-types).",
      screenshot: {
        src: '/images/device/m-logbook-materials.webp',
        alt: 'CivDocs logbook on a phone with materials and charges added for the day',
        caption: 'CivDocs logbook on a phone with materials and charges added for the day',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'what-goes-on-a-custom-civdocs-day-docket',
      h2: 'What goes on a custom CivDocs day docket',
      body: "The docket shows everything put on that plant hire logbook day:\n\n- the docket number and date\n- the job\n- the employee and company\n- start, finish, break, regular hours, overtime and total hours\n- the machine and its asset number\n- labour and travel\n- attachments\n- float shifts\n- materials and charges\n- the client's own docket, if the operator added it\n- the supervisor's sign-off, with the signature, name and time",
    },
    {
      id: 'signed-then-emailed-to-the-right-people',
      h2: 'Signed, then emailed to the right people',
      body: "The supervisor signs on the operator's phone, or the operator sends the sign-off by SMS or email if the supervisor is off site. After sign-off the operator taps **Create day docket**, checks the preview, and the branded PDF is emailed automatically to the day docket recipients set up on that job. Dockets only go to that job's list, not to every contact for the client.\n\nIf a docket is wrong, clear the day and void the day docket, then make the changes and create it again. The new docket is emailed to the recipients with a note that the old one was voided.\n\nMore detail on [supervisor sign-off](/features/logbook/supervisor-sign-off) and [branded day dockets](/features/logbook/day-dockets).",
      screenshot: {
        src: '/images/device/m-logbook-signoff.webp',
        alt: 'CivDocs supervisor sign-off on a phone, with options to sign on the phone or send by SMS or email',
        caption: 'CivDocs supervisor sign-off on a phone, with options to sign on the phone or send by SMS or email',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'from-branded-docket-to-invoice',
      h2: 'From branded docket to invoice',
      body: 'Signed dockets land on the job ready to invoice. At the end of the month, open the job, click **Create invoice**, pick the client, filter by date range and click **Select all**. The invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn\'t support docket attachments. Each invoice line shows the docket number in the description.\n\nOnce the supervisor signs off, the operator\'s hours also go to payroll. CivDocs handles EBA and CFMEU allowances automatically, and allowances can be charged back to the client if you want.\n\n> "End of month invoicing takes 20 minutes, not half a day."\n>\n> Harry, [HLM Earthworks](/case-studies/hlm-earthworks)',
    },
    {
      id: 'custom-printed-docket-books-vs-custom-civdocs-dockets',
      h2: 'Custom printed docket books vs custom CivDocs dockets',
      body: "| | Custom printed docket book | Custom day docket in CivDocs |\n| --- | --- | --- |\n| Your logo | Printed on each book when you order | Uploaded once, appears on every docket |\n| Changing your details | Reorder the books | Update your logo or trading name in settings |\n| Charges that aren't on the form | Written on the back or in the margin | Set up as your own materials and charges |\n| Sign-off | Supervisor signs the carbon copy | On the phone, or by SMS or email |\n| Getting to the client | Handed over or dropped off | Emailed automatically to the job's recipients |\n| Invoicing | Typed up by the office | Built from what's logged, synced as a draft |\n\nIf you still want a paper docket for now, our [free plant hire day docket template](/free-tools/templates/plant-hire-day-docket) is a blank PDF or Excel file you can download.",
    },
  ],
  faqs: [
    {
      question: 'Can I put my company logo on CivDocs day dockets?',
      answer:
        'Yes. Upload your logo in Settings > Organisations, at the bottom of the page. Your day dockets are then branded with your logo and company colours.',
    },
    {
      question: 'Are CivDocs day dockets customisable?',
      answer:
        'Yes. Your logo, company colours and trading name go on the docket, and you set up your own materials, charges and rate types, which the operator adds in the logbook. Each job also has its own list of people who receive the docket.',
    },
    {
      question: 'Can we use different logos for different trading names?',
      answer:
        'Yes. If you trade under more than one name, add another logo and company name in Settings > Organisations and assign it to a client. Documents for that client use that logo and name.',
    },
    {
      question: 'Can I add my own charges to a day docket?',
      answer:
        "Yes. Materials and charges are fully customisable and can be charged per tonne, per item, per load or however you charge. The operator adds them in the logbook, and they go onto that day's docket for the supervisor to sign and onto the job for invoicing.",
    },
    {
      question: 'Who receives a custom branded day docket?',
      answer:
        'The people set up as day docket recipients on that job. Each one is tagged as supervisor, engineer, office staff or other, and you can add as many email addresses as you want.',
    },
    {
      question: 'Do branded dockets get attached to the invoice?',
      answer:
        "Yes, for Xero and QuickBooks. When the invoice syncs as a draft, the day dockets are attached, combined into PDFs of about 10 dockets each. MYOB doesn't support docket attachments, so MYOB gets the draft invoice lines.",
    },
  ],
  cta: {
    h2: 'Send out day dockets with your logo on them',
    body: "Start a 14 day free trial, upload your logo and create your first branded day docket from the logbook. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    { href: '/features/logbook/day-dockets', title: 'Branded day dockets' },
    { href: '/features/logbook', title: 'Digital plant hire logbook' },
    { href: '/features/logbook/master-day-dockets', title: 'Master day dockets' },
    { href: '/plant-hire/day-docket-books', title: 'Day docket books and templates' },
    { href: '/features/logbook/electronic-day-dockets', title: 'Electronic day docket app' },
    { href: '/plant-hire/earthmoving-dockets', title: 'Earthmoving dockets' },
    { href: '/features/invoicing/dockets-attached', title: 'Invoices with dockets attached' },
  ],
  dateModified: '2027-01-01',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.civdocs.com.au/features/logbook/custom-day-dockets#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CivDocs', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Logbook', item: 'https://www.civdocs.com.au/features/logbook' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Custom day dockets',
            item: 'https://www.civdocs.com.au/features/logbook/custom-day-dockets',
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.civdocs.com.au/features/logbook/custom-day-dockets#webpage',
        url: 'https://www.civdocs.com.au/features/logbook/custom-day-dockets',
        name: 'Custom Day Dockets with Your Logo and Company Colours | CivDocs',
        description:
          'Customisable day dockets for Australian plant hire and civil businesses. Upload your logo, send dockets in your company colours and trading name, and add your own materials, charges and rate types.',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        inLanguage: 'en-AU',
        isPartOf: { '@id': 'https://www.civdocs.com.au/#website' },
        about: { '@id': 'https://www.civdocs.com.au/#software' },
        breadcrumb: { '@id': 'https://www.civdocs.com.au/features/logbook/custom-day-dockets#breadcrumb' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.civdocs.com.au/features/logbook/custom-day-dockets#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Can I put my company logo on CivDocs day dockets?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Upload your logo in Settings > Organisations, at the bottom of the page. Your day dockets are then branded with your logo and company colours.',
            },
          },
          {
            '@type': 'Question',
            name: 'Are CivDocs day dockets customisable?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Your logo, company colours and trading name go on the docket, and you set up your own materials, charges and rate types, which the operator adds in the logbook. Each job also has its own list of people who receive the docket.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can we use different logos for different trading names?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. If you trade under more than one name, add another logo and company name in Settings > Organisations and assign it to a client. Documents for that client use that logo and name.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can I add my own charges to a day docket?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. Materials and charges are fully customisable and can be charged per tonne, per item, per load or however you charge. The operator adds them in the logbook, and they go onto that day's docket for the supervisor to sign and onto the job for invoicing.",
            },
          },
          {
            '@type': 'Question',
            name: 'Who receives a custom branded day docket?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The people set up as day docket recipients on that job. Each one is tagged as supervisor, engineer, office staff or other, and you can add as many email addresses as you want.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do branded dockets get attached to the invoice?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes, for Xero and QuickBooks. When the invoice syncs as a draft, the day dockets are attached, combined into PDFs of about 10 dockets each. MYOB doesn't support docket attachments, so MYOB gets the draft invoice lines.",
            },
          },
        ],
      },
    ],
  },
};
