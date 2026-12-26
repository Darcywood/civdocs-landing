import type { CaseStudyData } from '@/data/case-studies/types';

export const hlmEarthworks: CaseStudyData = {
  slug: 'hlm-earthworks',
  route: '/case-studies/hlm-earthworks',
  title: 'HLM Earthworks Case Study: End-of-Month Invoicing in 20 Minutes | CivDocs',
  description:
    'How HLM Earthworks in Ipswich moved off paper logbooks to CivDocs prestarts, logbooks and project cost tracking, with end-of-month invoicing synced to Xero.',
  h1: 'HLM Earthworks case study: end-of-month invoicing in 20 minutes, not half a day',
  heroSummary:
    'HLM Earthworks is an Ipswich-based bulk earthworks, civil construction and plant hire business working across Queensland and into northern NSW. Since March 2026 they have used CivDocs for prestarts, logbooks, project cost tracking and end-of-month invoicing with Xero sync, after running on paper logbooks. Harry says end-of-month invoicing now takes 20 minutes, not half a day.',
  breadcrumbName: 'HLM Earthworks',
  ogImage: '/images/case-studies/hlm-earthworks/hlm-photo-1-hx145-excavator-site.jpg',
  since: 'March 2026',
  heroImage: {
    src: '/images/case-studies/hlm-earthworks/hlm-photo-1-hx145-excavator-site.jpg',
    alt: 'HLM Earthworks branded Hyundai HX145CR excavator on a sandy civil site',
    width: 2400,
    height: 1800,
    kind: 'photo',
  },
  snapshot: [
    { label: 'Company', value: 'HLM Earthworks Pty Ltd' },
    {
      label: 'Location',
      value: 'Ipswich, QLD. Works from far north Queensland, across far west Queensland and down to northern NSW',
    },
    { label: 'Contact', value: 'Harry (Harrison), Director' },
    {
      label: 'Segment',
      value: 'Bulk earthworks, civil construction, drainage and services, roadworks, plant hire and haulage',
    },
    {
      label: 'Fleet',
      value:
        'Excavators, dozers, graders, loaders, skid steers, rollers, articulated dump trucks, tippers and truck-and-dog combinations. GPS on dozers, graders and excavators',
    },
    {
      label: 'CivDocs usage',
      value: '6 users, 13 machines. Last 90 days: 260 dockets, 222 logbooks, 220 prestarts, 199 timesheets',
    },
    { label: 'Using CivDocs since', value: 'March 2026' },
    { label: 'Replaced', value: 'Paper logbooks' },
    { label: 'Key features used', value: 'Prestarts, logbooks, project cost tracking, end-of-month invoicing, Xero sync' },
    { label: 'Key result', value: 'End-of-month invoicing takes 20 minutes, not half a day' },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: 'HLM Earthworks is based in Ipswich and works from far north Queensland, across far west Queensland and down to northern NSW. The work covers bulk earthworks, civil construction on subdivisions, roadworks and waterways, drainage and services, and plant hire and haulage, for residential, commercial and infrastructure jobs.\n\nHarry (Harrison), the Director, has more than 10 years of construction industry experience as a multi-skilled operator and supervisor, including managing large civil construction jobs. The fleet includes excavators, dozers, graders, loaders, skid steers, rollers, articulated dump trucks, tippers and truck-and-dog combinations, with GPS on the dozers, graders and excavators.',
      images: [
        {
          src: '/images/case-studies/hlm-earthworks/hlm-photo-2-fleet-lineup-adt-excavator-dozer.jpg',
          alt: 'Volvo articulated dump truck, Komatsu excavator and Komatsu dozer lined up on a trimmed earthworks pad',
          width: 1448,
          height: 1086,
          kind: 'photo',
        },
        {
          src: '/images/case-studies/hlm-earthworks/hlm-photo-3-komatsu-excavator-loading-volvo-adt.jpg',
          alt: 'Komatsu PC290 excavator loading soil into a Volvo A30G articulated dump truck',
          width: 1448,
          height: 1086,
          kind: 'photo',
        },
      ],
    },
    {
      id: 'the-challenge-before-civdocs',
      h2: 'The challenge before CivDocs',
      body: 'Before CivDocs, HLM Earthworks ran on paper logbooks. At the end of the month, Harry pulled the hours out of the paper logbook and typed it all up, which used to take him half a day.',
    },
    {
      id: 'how-hlm-earthworks-uses-civdocs',
      h2: 'How HLM Earthworks uses CivDocs',
      body: '**Prestarts and logbooks.** Operators do their [prestart](/features/prestarts) on the phone, then log their hours and work completed in the [logbook](/features/logbook). Machine hours are checked against the last prestart, and a fault marked on the checklist alerts the mechanic. In the last 90 days the team logged 220 prestarts and 222 logbooks.\n\n**Project cost tracking.** HLM uses CivDocs for [job cost tracking](/civil-contractors/job-cost-tracking) on its projects. A prestart locks the machine\'s rate to the job, so the day\'s hours are costed to the right job or project, and on civil projects the crew can put their hours against the project scope they worked on. [Project budgets](/civil-contractors/project-budgets) show each project as on target, running hot or over budget while the job is still running.\n\n**End-of-month invoicing and Xero sync.** For [end-of-month invoicing](/plant-hire/end-of-month-invoicing), Harry picks the date range, selects everything logged on the job and creates the invoice. It lands in Xero as a draft with the day dockets attached ([Xero invoicing](/integrations/xero/invoicing)), and invoiced items are marked so nothing gets billed twice.',
      images: [
        {
          src: '/images/case-studies/hlm-earthworks/hlm-photo-5-hx145-excavator-on-float.jpg',
          alt: 'HLM branded Hyundai HX145CR excavator chained to a low-loader float outside the workshop',
          width: 2400,
          height: 1600,
          kind: 'photo',
        },
        {
          src: '/images/case-studies/hlm-earthworks/hlm-photo-4-komatsu-d65-dozer-gps-trim.jpg',
          alt: 'Komatsu D65EX dozer with GPS machine control mast trimming a clay pad',
          width: 2400,
          height: 1800,
          kind: 'photo',
        },
      ],
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: "End-of-month invoicing takes Harry 20 minutes, not half a day. The hours are already in CivDocs from the logbooks, so there's no pulling hours out of paper and typing them up again.",
    },
  ],
  quotes: [
    { text: 'End of month invoicing takes 20 minutes, not half a day.', attribution: 'Harry, HLM Earthworks' },
    {
      text: "End of month used to take me half a day, pulling hours from the logbook, typing it all up, checking it twice. Now the approved hours flow straight into the invoice and it syncs to Xero. I'm done in 20 minutes and I know it's right.",
      attribution: 'Harry, HLM Earthworks, Brisbane',
    },
    {
      text: "Pulling hours out of the paper logbook and typing it all up used to take me half a day. It's all on the phone now and it's done in 20 minutes.",
      attribution: 'Harry, HLM Earthworks',
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'What did HLM Earthworks use before CivDocs?',
      answer:
        'HLM Earthworks used paper logbooks. At the end of the month, Harry pulled the hours out of the paper logbook and typed it all up, which used to take half a day.',
    },
    {
      question: 'How long does end-of-month invoicing take HLM Earthworks with CivDocs?',
      answer:
        'Harry says end-of-month invoicing takes 20 minutes, not half a day. The approved hours flow straight into the invoice and it syncs to Xero.',
    },
    {
      question: 'What does HLM Earthworks use CivDocs for?',
      answer:
        'HLM Earthworks uses CivDocs for prestarts, logbooks, project cost tracking, and end-of-month invoicing with Xero sync.',
    },
    {
      question: 'How long has HLM Earthworks used CivDocs?',
      answer:
        'HLM Earthworks has used CivDocs since March 2026. In the last 90 days the team logged 260 dockets, 222 logbooks, 220 prestarts and 199 timesheets.',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/campbell-earthmoving', title: 'Campbell Earthmoving: admin down from 30 hours a week to 2' },
    { href: '/case-studies/elev8-earthworks', title: 'Elev8 Earthworks: no more typing dockets into Xero by hand' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/features/prestarts', title: 'Prestarts' },
    { href: '/features/logbook', title: 'Logbook' },
    { href: '/civil-contractors/job-cost-tracking', title: 'Job cost tracking' },
    { href: '/civil-contractors/project-budgets', title: 'Project budgets' },
    { href: '/plant-hire/end-of-month-invoicing', title: 'End-of-month invoicing' },
    { href: '/integrations/xero/invoicing', title: 'Xero invoicing' },
    { href: '/integrations/xero', title: 'Xero integration' },
    { href: '/features/invoicing', title: 'Invoicing' },
    { href: '/industries/earthmoving', title: 'Earthmoving software' },
    { href: '/civil-contractors', title: 'Civil contractor software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/hlm-earthworks#article',
        headline: 'HLM Earthworks case study: end-of-month invoicing in 20 minutes, not half a day',
        description:
          'How HLM Earthworks in Ipswich moved off paper logbooks to CivDocs prestarts, logbooks and project cost tracking, with end-of-month invoicing synced to Xero.',
        image: 'https://www.civdocs.com.au/images/case-studies/hlm-earthworks/hlm-photo-1-hx145-excavator-site.jpg',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'HLM Earthworks' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/hlm-earthworks',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'HLM Earthworks',
            item: 'https://www.civdocs.com.au/case-studies/hlm-earthworks',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What did HLM Earthworks use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'HLM Earthworks used paper logbooks. At the end of the month, Harry pulled the hours out of the paper logbook and typed it all up, which used to take half a day.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long does end-of-month invoicing take HLM Earthworks with CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Harry says end-of-month invoicing takes 20 minutes, not half a day. The approved hours flow straight into the invoice and it syncs to Xero.',
            },
          },
          {
            '@type': 'Question',
            name: 'What does HLM Earthworks use CivDocs for?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'HLM Earthworks uses CivDocs for prestarts, logbooks, project cost tracking, and end-of-month invoicing with Xero sync.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long has HLM Earthworks used CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'HLM Earthworks has used CivDocs since March 2026. In the last 90 days the team logged 260 dockets, 222 logbooks, 220 prestarts and 199 timesheets.',
            },
          },
        ],
      },
    ],
  },
};
