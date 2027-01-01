import type { ContentPageData } from '@/data/pages/types';

export const plantHireDayDocketBooks: ContentPageData = {
  slug: 'day-docket-books',
  route: '/plant-hire/day-docket-books',
  title: 'Day Docket Books and Day Docket Templates vs Digital Dockets | CivDocs',
  description:
    'Looking for a day docket book or day docket template? Download a free plant hire day docket template, or send custom branded day dockets with your logo from the CivDocs logbook, signed off and emailed to each job.',
  breadcrumb: [
    { name: 'CivDocs', href: '/' },
    { name: 'Plant hire', href: '/plant-hire' },
    { name: 'Day docket books' },
  ],
  h1: 'Day docket books and templates, or branded digital day dockets',
  audience:
    'For plant hire, earthmoving and civil businesses choosing between a printed docket book, a blank template and a digital docket app.',
  topAnswer:
    "A day docket book is a bound book of carbon copy dockets. The operator fills one in on site, tears out the top copy for the client or supervisor, and keeps the rest in the book for the office. A day docket template is the same form as a blank PDF, Word or Excel file that you print or fill in yourself.\n\nBoth work. CivDocs does the same job without the book: the operator logs the day on their phone, the supervisor signs off on the phone or by SMS or email, and a branded PDF day docket with your logo is emailed automatically to the people on that job. The signed docket then goes straight into invoicing.",
  screenshot: {
    src: '/images/device/m-day-docket-preview.webp',
    alt: 'CivDocs branded PDF day docket on a phone, ready to be emailed to the job\'s recipients',
    caption: 'CivDocs branded PDF day docket on a phone, ready to be emailed to the job\'s recipients',
    width: 940,
    height: 2000,
    device: 'phone',
  },
  sections: [
    {
      id: 'free-plant-hire-day-docket-template',
      h2: 'Free plant hire day docket template',
      body: "If you want to stay on paper for now, download our free [plant hire day docket template](/free-tools/templates/plant-hire-day-docket). It's free, with no sign-up and no email needed, as a PDF to print or an Excel file to fill in on a computer.\n\nIt records one machine on one job for one day, for wet hire or dry hire, and includes:\n\n- docket number, date, and a tick box for wet hire or dry hire\n- client, job name or site, client PO or order number, and the client's own docket number\n- machine, make and model, asset or fleet number, operator and supervisor on site\n- start, finish, break, total, normal and overtime, on separate lines for machine hours, operator labour hours and travel\n- attachments such as GPS, UTS, hammer or bucket, plus float shifts and standby or delay\n- materials and charges, with docket or reference number, quantity and unit\n- work completed today\n- for dry hire, the hour meter, fuel level, condition and attachments sent, when the machine goes out and comes back\n- sign-off for the operator and the client supervisor",
      screenshot: {
        src: '/free-tools/templates/previews/civdocs-plant-hire-day-docket-template-1.png',
        alt: 'Blank plant hire day docket template with job, machine, hours, attachments, dry hire condition and sign-off sections',
        caption: 'Preview of the blank PDF. Open the PDF to see it full size.',
        width: 909,
        height: 1287,
        device: 'desktop',
      },
    },
    {
      id: 'what-goes-on-a-day-docket',
      h2: 'What goes on a day docket',
      body: "Whether it's in a book, on a template or in an app, a plant hire or earthmoving day docket should show:\n\n| Field | Why it's there |\n| --- | --- |\n| Docket number | So the office and the client can match the docket to the invoice |\n| Date | Weekend and public holiday rates depend on it |\n| Client, job or site | Matches the docket to the purchase order and the invoice |\n| Machine and asset or fleet number | Shows which machine did the work |\n| Operator | Shows who was on the machine |\n| Start, finish, break and total hours | What the client is charged for |\n| Wet or dry hire | Changes how the day is charged |\n| Attachments, float shifts and standby | Charges that are easy to leave off |\n| Materials and charges | Anything charged on to the client |\n| Work completed | What the machine did that day |\n| Supervisor sign-off | Proof the client accepted the hours |\n\nFor more background, read [what is a plant hire docket](/blog/what-is-plant-hire-docket-australia-2026).",
    },
    {
      id: 'custom-docket-books-with-your-logo',
      h2: 'Custom docket books with your logo',
      body: "Printers sell custom docket books with your logo, contact details and your own numbering, usually as duplicate or triplicate carbonless copies. They look professional, but every change means another print run, and the dockets still have to get from the ute to the office and then be typed up.\n\nIn CivDocs the branding is an upload. Add your logo in **Settings > Organisations** and your day dockets are branded with your logo and company colours. If you trade under more than one name, add another logo and company name and assign it to a client, and that client's dockets go out under that name. See [custom day dockets](/features/logbook/custom-day-dockets).",
    },
    {
      id: 'day-docket-book-vs-template-vs-civdocs',
      h2: 'Day docket book vs template vs CivDocs',
      body: "| | Printed day docket book | Day docket template | CivDocs digital day docket |\n| --- | --- | --- | --- |\n| Your logo | Printed when you order | Added by hand or in Excel | Uploaded once, on every docket |\n| Where it's filled in | On site, in the book | Printed or on a computer | On the operator's phone |\n| Attachments and floats | Written down if remembered | Written down if remembered | Added in the logbook, rolls onto the docket |\n| Sign-off | Supervisor signs the carbon copy | Signed on paper | On the phone, or by SMS or email |\n| Getting to the client | Handed over | Emailed or handed over by the office | Emailed automatically to the job's recipients |\n| Getting to the office | Handed in or photographed | Collected by the office | Already in CivDocs, admins see every logbook |\n| Invoicing | Typed up by hand | Typed up by hand | Built from what's logged, synced as a draft to Xero, MYOB or QuickBooks |",
    },
    {
      id: 'how-a-digital-day-docket-works-in-civdocs',
      h2: 'How a digital day docket works in CivDocs',
      body: "1. **Prestart.** The operator does the prestart on the machine.\n2. **Log hours.** They log the day's times and breaks, and write what work was completed. What they write here is what appears on the day docket.\n3. **Attachments.** They add attachments like GPS, UTS or hammers, charged at a flat daily rate or an hourly rate. Float shifts are added here too.\n4. **Labour and travel.** Labour hours, and travel hours charged at a labour rate or a machine rate.\n5. **Client's docket.** They can add the client's own docket, which shows on your day docket for cross-referencing.\n6. **Materials and charges.** Your own materials and charges, like a load of topsoil or metres of kerb.\n7. **Supervisor sign-off.** The operator hands the phone to the supervisor, or sends it by SMS or email if he's off site.\n8. **Create day docket.** The operator checks the preview, and CivDocs creates a PDF with your logo. It's emailed automatically to the day docket recipients on the job.\n\nOn big hourly hire sites, [master day dockets](/features/logbook/master-day-dockets) put every machine and hour onto one docket for the day.",
      screenshot: {
        src: '/images/device/m-logbook-day.webp',
        alt: 'CivDocs logbook on a phone with a completed prestart, hours logged and an attachment added',
        caption: 'CivDocs logbook on a phone with a completed prestart, hours logged and an attachment added',
        width: 940,
        height: 2000,
        device: 'phone',
      },
    },
    {
      id: 'customers-who-moved-off-paper-docket-books',
      h2: 'Customers who moved off paper docket books',
      body: '[Elev8 Earthworks](/case-studies/elev8-earthworks) does final trim grader hire and moved off paper docket books to CivDocs in May 2026. Since then, nothing has to be typed into Xero by hand and statements stop going missing.\n\n[JAL Civil Earthworks](/case-studies/jal-civil-earthworks) moved off paper dockets and paper morning prestarts to CivDocs in January 2026. John Lynch says: "Day dockets are perfect for what we do. The supervisor and the office get a copy at the end of each day, so everyone is on the same page."',
    },
    {
      id: 'from-docket-to-invoice',
      h2: 'From docket to invoice',
      body: "Signed dockets land on the job ready to invoice. Pick the date range, click **Select all**, and the invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks, the day dockets are attached to the invoice, combined into PDFs of about 10 dockets each. MYOB doesn't support docket attachments.\n\nOnce the supervisor signs off, hours go to payroll, and CivDocs handles EBA and CFMEU allowances automatically.",
    },
  ],
  faqs: [
    {
      question: 'What is a day docket book?',
      answer:
        'A day docket book is a bound book of carbon copy forms used to record a day\'s work on site. The operator fills in a docket, gives the top copy to the client or supervisor, and the copy left in the book goes back to the office for invoicing.',
    },
    {
      question: 'Is there a free day docket template?',
      answer:
        "Yes. CivDocs has a free [plant hire day docket template](/free-tools/templates/plant-hire-day-docket) for wet and dry hire, as a PDF or Excel file, with no sign-up needed. There's also a free [float shift docket template](/free-tools/templates/float-shift-docket).",
    },
    {
      question: 'Can I get day dockets with my company logo?',
      answer:
        'Yes. Upload your logo in Settings > Organisations and CivDocs day dockets are branded with your logo and company colours. If you trade under more than one name, you can assign a different logo and company name to each client.',
    },
    {
      question: 'What should a plant hire day docket include?',
      answer:
        "The docket number, date, client and job, machine and asset number, operator, start, finish, break and total hours, wet or dry hire, attachments, float shifts, materials and charges, work completed and the supervisor's sign-off.",
    },
    {
      question: "Can the supervisor sign a digital docket if he's left site?",
      answer:
        "Yes. The operator can send the sign-off to the supervisor by SMS or email. Once it's signed, the operator creates the day docket and it's emailed to the job's recipients.",
    },
    {
      question: 'Do digital day dockets go into Xero, MYOB or QuickBooks?',
      answer:
        'Yes. Signed dockets are invoiced from the job, and the invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks the day dockets are attached to the invoice.',
    },
  ],
  cta: {
    h2: 'Put the docket book away',
    body: "Start a 14 day free trial and send your first branded day docket from the logbook. Or book a call and we'll show you how it works.",
  },
  relatedLinks: [
    { href: '/free-tools/templates/plant-hire-day-docket', title: 'Free plant hire day docket template' },
    { href: '/features/logbook/custom-day-dockets', title: 'Custom day dockets with your logo' },
    { href: '/features/logbook/day-dockets', title: 'Branded day dockets' },
    { href: '/features/logbook/electronic-day-dockets', title: 'Electronic day docket app' },
    {
      href: '/blog/paper-docket-books-to-digital-dockets-plant-hire',
      title: 'Moving from paper docket books to digital dockets',
    },
    { href: '/best/plant-hire-docket-app-australia', title: 'Best plant hire docket app in Australia' },
    { href: '/plant-hire', title: 'Plant hire software' },
  ],
  dateModified: '2027-01-01',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.civdocs.com.au/plant-hire/day-docket-books#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'CivDocs', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Plant Hire', item: 'https://www.civdocs.com.au/plant-hire' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Day docket books',
            item: 'https://www.civdocs.com.au/plant-hire/day-docket-books',
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': 'https://www.civdocs.com.au/plant-hire/day-docket-books#webpage',
        url: 'https://www.civdocs.com.au/plant-hire/day-docket-books',
        name: 'Day Docket Books and Day Docket Templates vs Digital Dockets | CivDocs',
        description:
          'Looking for a day docket book or day docket template? Download a free plant hire day docket template, or send custom branded day dockets with your logo from the CivDocs logbook, signed off and emailed to each job.',
        datePublished: '2027-01-01',
        dateModified: '2027-01-01',
        inLanguage: 'en-AU',
        isPartOf: { '@id': 'https://www.civdocs.com.au/#website' },
        about: { '@id': 'https://www.civdocs.com.au/#software' },
        breadcrumb: { '@id': 'https://www.civdocs.com.au/plant-hire/day-docket-books#breadcrumb' },
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.civdocs.com.au/plant-hire/day-docket-books#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is a day docket book?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "A day docket book is a bound book of carbon copy forms used to record a day's work on site. The operator fills in a docket, gives the top copy to the client or supervisor, and the copy left in the book goes back to the office for invoicing.",
            },
          },
          {
            '@type': 'Question',
            name: 'Is there a free day docket template?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. CivDocs has a free plant hire day docket template for wet and dry hire, as a PDF or Excel file, with no sign-up needed. There's also a free float shift docket template.",
            },
          },
          {
            '@type': 'Question',
            name: 'Can I get day dockets with my company logo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Upload your logo in Settings > Organisations and CivDocs day dockets are branded with your logo and company colours. If you trade under more than one name, you can assign a different logo and company name to each client.',
            },
          },
          {
            '@type': 'Question',
            name: 'What should a plant hire day docket include?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "The docket number, date, client and job, machine and asset number, operator, start, finish, break and total hours, wet or dry hire, attachments, float shifts, materials and charges, work completed and the supervisor's sign-off.",
            },
          },
          {
            '@type': 'Question',
            name: "Can the supervisor sign a digital docket if he's left site?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Yes. The operator can send the sign-off to the supervisor by SMS or email. Once it's signed, the operator creates the day docket and it's emailed to the job's recipients.",
            },
          },
          {
            '@type': 'Question',
            name: 'Do digital day dockets go into Xero, MYOB or QuickBooks?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Signed dockets are invoiced from the job, and the invoice syncs to Xero, MYOB or QuickBooks as a draft. For Xero and QuickBooks the day dockets are attached to the invoice.',
            },
          },
        ],
      },
    ],
  },
};
