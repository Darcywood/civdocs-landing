import type { CaseStudyData } from '@/data/case-studies/types';

export const elev8Earthworks: CaseStudyData = {
  slug: 'elev8-earthworks',
  route: '/case-studies/elev8-earthworks',
  title: 'Elev8 Earthworks Case Study: From Paper Docket Books to Xero | CivDocs',
  description:
    'How Jackson at Elev8 Earthworks, a final trim grader hire business, moved off paper docket books and stopped typing everything into Xero and missing statements.',
  h1: 'Elev8 Earthworks case study: off paper docket books and into Xero without the retyping',
  heroSummary:
    'Elev8 Earthworks is a final trim grader hire business with a grader and a posi track. Before CivDocs, Jackson used paper docket books, and the headache was typing everything into Xero by hand and missing statements. Since May 2026, Elev8 has run its dockets through CivDocs, and Jackson left a verified 5-star review on G2.',
  breadcrumbName: 'Elev8 Earthworks',
  ogImage: '/images/case-studies/elev8-earthworks/grader-warehouse-branded.jpg',
  since: 'May 2026',
  heroImage: {
    src: '/images/case-studies/elev8-earthworks/grader-warehouse-branded.jpg',
    alt: 'Elev8 Earthworks branded CAT grader inside a large industrial warehouse build',
    width: 1320,
    height: 1330,
    kind: 'photo',
  },
  snapshot: [
    { label: 'Company', value: 'Elev8 Earthworks' },
    { label: 'Contact', value: 'Jackson Edwards (Jacko)' },
    { label: 'Segment', value: 'Final trim grader hire' },
    { label: 'Fleet', value: 'A grader and a posi track. 8 machines in CivDocs' },
    { label: 'CivDocs usage', value: '156 dockets, 164 prestarts and 160 timesheets since May 2026' },
    { label: 'Using CivDocs since', value: 'May 2026' },
    { label: 'Replaced', value: 'Paper docket books' },
    { label: 'Key features used', value: 'Logbook, day dockets, invoicing, Xero sync' },
    { label: 'Key result', value: 'No more typing everything into Xero by hand, and statements stop going missing' },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: 'Elev8 Earthworks does final trim grader hire. Jackson runs a grader and a posi track, and there are 8 machines set up in CivDocs.',
      images: [
        {
          src: '/images/case-studies/elev8-earthworks/grader-sunset-pad.jpg',
          alt: 'Elev8 Earthworks CAT grader on a trimmed pad at sunset',
          width: 1320,
          height: 1520,
          kind: 'photo',
        },
      ],
    },
    {
      id: 'the-challenge-before-civdocs',
      h2: 'The challenge before CivDocs',
      body: 'Before CivDocs, Jackson used paper docket books. The big headache was trying to type everything up into Xero by hand, and statements were getting missed.',
    },
    {
      id: 'how-elev8-earthworks-uses-civdocs',
      h2: 'How Elev8 Earthworks uses CivDocs',
      body: '**Dockets on the phone.** Instead of a paper docket book, the day is logged in the CivDocs [logbook](/features/logbook). The operator does the prestart, logs the hours and work completed, and the supervisor signs off. The branded [day docket](/features/logbook/day-dockets) is then created from what\'s logged and emailed to the people listed on the job.\n\n**Invoicing into Xero.** For [invoicing](/features/invoicing), everything logged on the job can be pulled in by date range and selected in one go. The invoice syncs to [Xero](/integrations/xero/invoicing) as a draft with the day dockets attached, so the dockets don\'t have to be typed in again. Invoiced items are marked so nothing gets billed twice ([no double billing](/features/invoicing/no-double-billing)).\n\n**Simple enough to stick with.** Jackson\'s own words on the CivDocs site: "CivDocs is the one that stuck, dead simple, and it\'s stayed that way."',
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: 'Since May 2026, Elev8 has logged 156 dockets, 164 prestarts and 160 timesheets in CivDocs. The dockets are captured on site instead of in a paper book, and they flow through to invoicing and Xero without being typed up by hand.',
      images: [
        {
          src: '/images/case-studies/elev8-earthworks/grader-golden-hour-site.jpg',
          alt: 'CAT grader on a civil site at golden hour',
          width: 1320,
          height: 1920,
          kind: 'photo',
        },
      ],
    },
  ],
  quotes: [
    { text: 'My bookkeeper loves it.', attribution: 'Jacko, Elev8 Earthworks' },
    {
      text: "I don't have time to figure out complicated systems between jobs. CivDocs is the one that stuck, dead simple, and it's stayed that way.",
      attribution: 'Jacko, Elev8 Earthworks',
    },
  ],
  g2Review: {
    intro: 'Jackson left a verified 5-star review of CivDocs on G2, titled "Easy to Use and a Huge Time-Saver for Invoicing".',
    linkText: "Read Jackson's 5-star review on G2",
    href: 'https://www.g2.com/products/civdocs/reviews',
  },
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'What did Elev8 Earthworks use before CivDocs?',
      answer:
        'Elev8 Earthworks used paper docket books. Jackson had to type everything up into Xero by hand and was missing statements.',
    },
    {
      question: 'How does CivDocs get dockets into Xero?',
      answer:
        "Invoices are built from what's logged on the job in CivDocs, picked by date range. The invoice syncs to Xero as a draft with the day dockets attached, so the dockets don't need to be typed in again.",
    },
    {
      question: "Where can I read Jackson's review of CivDocs?",
      answer:
        'Jackson\'s verified 5-star G2 review, "Easy to Use and a Huge Time-Saver for Invoicing", is on the [CivDocs reviews page on G2](https://www.g2.com/products/civdocs/reviews).',
    },
    {
      question: 'How long has Elev8 Earthworks used CivDocs?',
      answer:
        'Elev8 Earthworks has used CivDocs since May 2026. Since then they have logged 156 dockets, 164 prestarts and 160 timesheets.',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/glade-civil', title: 'Glade Civil: machine profitability, servicing and float fees' },
    { href: '/case-studies/hlm-earthworks', title: 'HLM Earthworks: end-of-month invoicing in 20 minutes' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/features/logbook', title: 'Logbook' },
    { href: '/features/logbook/day-dockets', title: 'Day dockets' },
    { href: '/features/invoicing', title: 'Invoicing' },
    { href: '/features/invoicing/dockets-attached', title: 'Dockets attached to invoices' },
    { href: '/features/invoicing/no-double-billing', title: 'No double billing' },
    { href: '/integrations/xero', title: 'Xero integration' },
    { href: '/integrations/xero/invoicing', title: 'Xero invoicing' },
    { href: '/blog/plant-hire-logbook-software-australia', title: 'Plant hire logbook software in Australia' },
    { href: '/plant-hire', title: 'Plant hire software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/elev8-earthworks#article',
        headline: 'Elev8 Earthworks case study: off paper docket books and into Xero without the retyping',
        description:
          'How Jackson at Elev8 Earthworks, a final trim grader hire business, moved off paper docket books and stopped typing everything into Xero and missing statements.',
        image: 'https://www.civdocs.com.au/images/case-studies/elev8-earthworks/grader-warehouse-branded.jpg',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'Elev8 Earthworks' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/elev8-earthworks',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Elev8 Earthworks',
            item: 'https://www.civdocs.com.au/case-studies/elev8-earthworks',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What did Elev8 Earthworks use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Elev8 Earthworks used paper docket books. Jackson had to type everything up into Xero by hand and was missing statements.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does CivDocs get dockets into Xero?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Invoices are built from what's logged on the job in CivDocs, picked by date range. The invoice syncs to Xero as a draft with the day dockets attached, so the dockets don't need to be typed in again.",
            },
          },
          {
            '@type': 'Question',
            name: "Where can I read Jackson's review of CivDocs?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Jackson\'s verified 5-star G2 review, "Easy to Use and a Huge Time-Saver for Invoicing", is on the CivDocs reviews page on G2 at https://www.g2.com/products/civdocs/reviews.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long has Elev8 Earthworks used CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Elev8 Earthworks has used CivDocs since May 2026. Since then they have logged 156 dockets, 164 prestarts and 160 timesheets.',
            },
          },
        ],
      },
    ],
  },
};
