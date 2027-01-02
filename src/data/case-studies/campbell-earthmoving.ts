import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const campbellEarthmoving: CaseStudyData = {
  slug: 'campbell-earthmoving',
  route: '/case-studies/campbell-earthmoving',
  title: 'Campbell Earthmoving Case Study: Admin Down to 2 Hours a Week | CivDocs',
  description:
    'How Ryan at Campbell Earthmoving moved off Excel spreadsheets and paper dockets, and cut admin from around 30 hours a week to 2 with CivDocs payroll and invoicing.',
  h1: 'Campbell Earthmoving case study: admin cut from around 30 hours a week to 2',
  heroSummary:
    'Campbell Earthmoving used Excel spreadsheets and paper dockets before CivDocs. They kept missing items on invoices and struggled with payroll, and admin took around 30 hours every week. Since May 2026 they have used CivDocs, and payroll and invoicing have brought that admin down to 2 hours a week.',
  breadcrumbName: 'Campbell Earthmoving',
  customerWebsite: 'https://www.campbellearthmoving.com.au/',
  ogImage: '/homepage_logos/6.png',
  since: 'May 2026',
  logo: {
    src: '/homepage_logos/6.png',
    alt: 'Campbell Earthmoving logo',
    width: 1563,
    height: 1563,
    kind: 'logo',
  },
  snapshot: [
    { label: 'Company', value: 'Campbell Earthmoving' },
    { label: 'Contact', value: 'Ryan (Ryan James Campbell)' },
    { label: 'Segment', value: 'Plant hire and earthmoving' },
    { label: 'Crew and fleet', value: 'Roughly 5 users, 6 machines' },
    { label: 'Using CivDocs since', value: 'May 2026' },
    { label: 'Replaced', value: 'Excel spreadsheets and paper dockets' },
    { label: 'Key features used', value: 'Payroll, invoicing' },
    { label: 'Key result', value: 'Payroll and invoicing cut admin from around 30 hours a week to 2 hours a week' },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: 'Campbell Earthmoving is a plant hire and earthmoving business run by Ryan, with roughly 5 users and 6 machines in CivDocs.',
    },
    {
      id: 'the-challenge-before-civdocs',
      h2: 'The challenge before CivDocs',
      body: 'Before CivDocs, Campbell Earthmoving used Excel spreadsheets and paper dockets. They kept missing heaps of items on invoices, and they struggled with payroll. Admin took around 30 hours every week.',
    },
    {
      id: 'how-campbell-earthmoving-uses-civdocs',
      h2: 'How Campbell Earthmoving uses CivDocs',
      body: "**Invoicing.** In CivDocs, the hours, attachments and other charges logged on site go onto the job. When it's time to invoice, [invoicing](/features/invoicing) pulls in everything logged on the job for the date range, so items don't get missed the way they did on spreadsheets and paper dockets. The invoice syncs to Xero, MYOB or QuickBooks as a draft, and invoiced items are marked so nothing gets billed twice.\n\n**Payroll.** Every hour logged in CivDocs goes to [payroll](/features/payroll) once the supervisor signs off, landing as a draft timesheet for the office to check. CivDocs payroll works with [Xero payroll](/integrations/xero/payroll), MYOB and QuickBooks, and overtime can be set up the way the business pays it, daily or weekly. That takes out the typing of timesheets into payroll that Ryan was struggling with.",
      images: [caseStudyScreenshots.payroll, caseStudyScreenshots.invoicing, caseStudyScreenshots.xero],
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: 'Payroll and invoicing are easy now. Admin has gone from around 30 hours a week to 2 hours a week, which gives Ryan that time back to spend on site instead of behind a desk.',
    },
  ],
  quotes: [
    {
      text: 'CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.',
      attribution: 'Ryan, Campbell Earthmoving',
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'What did Campbell Earthmoving use before CivDocs?',
      answer:
        'Campbell Earthmoving used Excel spreadsheets and paper dockets. They kept missing heaps of items on invoices and struggled with payroll.',
    },
    {
      question: 'How much admin time does CivDocs save Campbell Earthmoving?',
      answer:
        'Payroll and invoicing cut their admin from around 30 hours a week to 2 hours a week. Ryan says CivDocs saves them around 30 hours of admin every week.',
    },
    {
      question: 'How does CivDocs payroll work?',
      answer:
        'Hours logged in CivDocs go to payroll once the supervisor signs off, landing as a draft timesheet for the office to check. CivDocs payroll works with Xero, MYOB and QuickBooks.',
    },
    {
      question: 'How long has Campbell Earthmoving used CivDocs?',
      answer: 'Campbell Earthmoving has used CivDocs since May 2026.',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/hlm-earthworks', title: 'HLM Earthworks: end-of-month invoicing in 20 minutes' },
    { href: '/case-studies/elev8-earthworks', title: 'Elev8 Earthworks: no more typing dockets into Xero by hand' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/features/payroll', title: 'Payroll' },
    { href: '/features/payroll/overtime-rules', title: 'Payroll overtime rules' },
    { href: '/integrations/xero/payroll', title: 'Xero payroll' },
    { href: '/features/invoicing', title: 'Invoicing' },
    { href: '/features/invoicing/no-double-billing', title: 'No double billing' },
    { href: '/plant-hire/end-of-month-invoicing', title: 'End-of-month invoicing' },
    { href: '/features/logbook', title: 'Logbook' },
    { href: '/blog/timesheet-app-civil-contractors', title: 'Timesheet app for civil contractors' },
    { href: '/best/construction-payroll-software-australia', title: 'Best construction payroll software in Australia' },
    { href: '/plant-hire', title: 'Plant hire software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/campbell-earthmoving#article',
        headline: 'Campbell Earthmoving case study: admin cut from around 30 hours a week to 2',
        description:
          'How Ryan at Campbell Earthmoving moved off Excel spreadsheets and paper dockets, and cut admin from around 30 hours a week to 2 with CivDocs payroll and invoicing.',
        image: 'https://www.civdocs.com.au/homepage_logos/6.png',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'Campbell Earthmoving' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/campbell-earthmoving',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Campbell Earthmoving',
            item: 'https://www.civdocs.com.au/case-studies/campbell-earthmoving',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What did Campbell Earthmoving use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Campbell Earthmoving used Excel spreadsheets and paper dockets. They kept missing heaps of items on invoices and struggled with payroll.',
            },
          },
          {
            '@type': 'Question',
            name: 'How much admin time does CivDocs save Campbell Earthmoving?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Payroll and invoicing cut their admin from around 30 hours a week to 2 hours a week. Ryan says CivDocs saves them around 30 hours of admin every week.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does CivDocs payroll work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Hours logged in CivDocs go to payroll once the supervisor signs off, landing as a draft timesheet for the office to check. CivDocs payroll works with Xero, MYOB and QuickBooks.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long has Campbell Earthmoving used CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Campbell Earthmoving has used CivDocs since May 2026.',
            },
          },
        ],
      },
    ],
  },
};
