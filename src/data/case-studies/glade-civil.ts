import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const gladeCivil: CaseStudyData = {
  slug: 'glade-civil',
  route: '/case-studies/glade-civil',
  title: 'Glade Civil Case Study: Grader Hire Machine Profitability | CivDocs',
  description:
    'How Glade Civil, a Victorian Tier 1 wet hire grader specialist, moved off DocketBook to track machine profitability, servicing and float fees in CivDocs.',
  h1: 'Glade Civil case study: tracking machine profitability, servicing and float fees on Tier 1 grader work',
  heroSummary:
    'Glade Civil is a Victorian wet hire specialist running precision GPS and UTS final trim for Tier 1 contractors. They moved from DocketBook to CivDocs in March 2026 to track machine profitability and servicing and maintenance across the fleet. CivDocs also flags a float fee to the operator when a machine moves site, so float fees and UTS/GPS attachment charges stop getting missed.',
  breadcrumbName: 'Glade Civil',
  ogImage: '/images/case-studies/glade-civil/grader-uts-roadbase.jpg',
  since: 'March 2026',
  heroImage: {
    src: '/images/case-studies/glade-civil/grader-uts-roadbase.jpg',
    alt: 'Glade Civil branded CAT grader with UTS mast trimming road base',
    width: 1320,
    height: 1285,
    kind: 'photo',
  },
  snapshot: [
    { label: 'Company', value: 'Glade Civil Pty Ltd' },
    { label: 'Location', value: 'Victoria, metro and regional' },
    { label: 'Contact', value: 'Reece, Director' },
    {
      label: 'Segment',
      value: 'Tier 1 wet hire grader specialist: precision Trimble GPS and UTS final trim, live rail corridors, night shifts',
    },
    {
      label: 'Fleet',
      value:
        '7 Caterpillar 140M to 150M graders with Trimble GPS and UTS 3D machine control, plus CAT 299 Posi Track loaders',
    },
    {
      label: 'CivDocs usage',
      value: 'Roughly 20 users and 15 machines since March 2026',
    },
    { label: 'Using CivDocs since', value: 'March 2026' },
    { label: 'Replaced', value: 'DocketBook' },
    {
      label: 'Key features used',
      value:
        'Machine profitability, servicing and maintenance history, float fees, UTS/GPS attachments, day dockets, supervisor sign-off, invoicing',
    },
    {
      label: 'Key result',
      value:
        'Float fees are flagged to the operator when a machine moves site, so float fees and attachment charges stop getting missed',
    },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: 'Glade Civil is a Victorian-based wet hire specialist delivering precision GPS and UTS-guided final trim and bulk earthworks support on major transport and infrastructure projects. With over 15 years of industry experience, the team has worked on North East Link, West Gate Tunnel, Metro Tunnel, the M80 Ring Road upgrades, the Pakenham Road Upgrade and Major Road Projects Victoria packages, plus more than 30 Level Crossing Removal packages and rail corridor upgrades.\n\nThe grader fleet is 7 Caterpillar 140M to 150M graders fitted with Trimble GPS and UTS machine control, backed up by CAT 299 Posi Track loaders with box blades and grading attachments. The operators work in live rail corridors, on night shifts and on tight-tolerance pavement preparation.',
      images: [
        {
          src: '/images/case-studies/glade-civil/grader-rail-tunnel-night.jpg',
          alt: 'CAT grader working a night shift inside a brick rail tunnel',
          width: 1320,
          height: 1637,
          kind: 'photo',
        },
      ],
    },
    {
      id: 'the-challenge-before-civdocs',
      h2: 'The challenge before CivDocs',
      body: "Before CivDocs, Glade Civil used DocketBook, which didn't cover what they needed. They use CivDocs to see machine profitability and to keep on top of servicing and maintenance, and DocketBook didn't do that for them.\n\nOn Tier 1 work, every hour and every UTS attachment has to be logged correctly or the invoice to the head contractor is wrong. Float movements between sites are easy to miss when the record depends on someone remembering to write them down.",
    },
    {
      id: 'how-glade-civil-uses-civdocs',
      h2: 'How Glade Civil uses CivDocs',
      body: "**Machine profitability.** In [machine profitability](/features/plant-and-equipment/machine-profitability), each machine's Earnings and upkeep pulls everything that machine has earned in CivDocs over any time frame, then takes off servicing, repayments and fuel to show what it's really making or losing. That gives Reece a running view of each grader instead of a guess at the end of the year.\n\n**Servicing and maintenance.** Each machine's page in [plant and equipment](/features/plant-and-equipment) keeps its prestart history, faults and hours, with [service history](/features/plant-and-equipment/service-history) for planned services and [maintenance](/features/plant-and-equipment/maintenance) for breakdown repairs and expendables. [Service reminders](/features/plant-and-equipment/service-reminders) can be set to email the mechanic before a machine is due, for example 100 hours out.\n\n**Float fees and UTS/GPS attachments.** This is the part Reece calls out. When a machine moves between jobs, [float fees](/features/plant-and-equipment/float-fees) in CivDocs asks the operator if they want to add a float. The float goes on that day's docket, creates its own receipt and lands on the job ready to invoice. Operators add [attachments](/features/plant-and-equipment/attachments) like GPS and UTS in the logbook, charged at a flat daily rate or an hourly rate, and they roll onto the day docket, the job and the invoice.\n\n**Dockets, sign-off and billing.** Operators capture the day on site in the [logbook](/features/logbook). The supervisor signs off on the phone, or by SMS or email if he's off site, and the branded [day docket](/features/logbook/day-dockets) is created from what's logged. From there it goes to [invoicing](/features/invoicing), where everything logged on the job can be pulled in by date range.",
      images: [
        {
          src: '/images/case-studies/glade-civil/grader-150-gps-coastal.jpg',
          alt: 'CAT 150 grader with GPS and UTS masts on a coastal civil site',
          width: 1320,
          height: 764,
          kind: 'photo',
        },
        caseStudyScreenshots.machineProfitability,
        {
          src: '/images/case-studies/glade-civil/grader-on-float.jpg',
          alt: 'CAT grader loaded on a low-loader float truck',
          width: 1320,
          height: 1045,
          kind: 'photo',
        },
      ],
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: 'Glade Civil now tracks machine profitability and servicing and maintenance in CivDocs, and float fees are flagged to the operator when a machine moves site. Since March 2026 the team has used CivDocs across roughly 20 users and 15 machines.',
    },
  ],
  quotes: [
    { text: 'Perfect for tracking UTS/GPS and float movements.', attribution: 'Reece, Glade Civil' },
    {
      text: "We're running graders across Tier One infrastructure, night shifts, live rail corridors, multiple machines on multiple sites. Every hour and UTS attachment needs to be logged correctly or the invoice to the head contractor is wrong. CivDocs captures it on site, supervisor signs it off, and it goes straight to billing. No more chasing operators at the end of the week.",
      attribution: 'Reece, Glade Civil',
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'What did Glade Civil use before CivDocs?',
      answer:
        "Glade Civil used DocketBook before CivDocs. It didn't cover what they needed, because they use CivDocs for machine profitability and for servicing and maintenance.",
    },
    {
      question: 'How does CivDocs stop float fees being missed?',
      answer:
        "When a machine moves between jobs, CivDocs flags it to the operator when they log their hours and asks if they want to add a float. The float goes on that day's docket and lands on the job ready to invoice.",
    },
    {
      question: 'How are UTS and GPS attachments charged in CivDocs?',
      answer:
        'Operators add attachments like GPS and UTS in the logbook. Each attachment can be charged at a flat daily rate or an hourly rate, and it rolls onto the day docket, the job and the invoice.',
    },
    {
      question: 'How long has Glade Civil used CivDocs?',
      answer:
        'Glade Civil has used CivDocs since March 2026. The team has roughly 20 users and 15 machines.',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/elev8-earthworks', title: 'Elev8 Earthworks: final trim grader hire off paper docket books' },
    { href: '/case-studies/fogarty-earthmoving', title: 'Fogarty Earthmoving: no more missed attachments and float fees' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/features/plant-and-equipment/machine-profitability', title: 'Machine profitability' },
    { href: '/features/plant-and-equipment', title: 'Plant and equipment' },
    { href: '/features/plant-and-equipment/service-reminders', title: 'Service reminders' },
    { href: '/features/plant-and-equipment/float-fees', title: 'Float fees' },
    { href: '/features/plant-and-equipment/attachments', title: 'Attachments' },
    { href: '/features/logbook', title: 'Logbook' },
    { href: '/features/logbook/day-dockets', title: 'Day dockets' },
    { href: '/features/logbook/supervisor-sign-off', title: 'Supervisor sign-off' },
    { href: '/features/invoicing', title: 'Invoicing' },
    { href: '/plant-hire/wet-hire-dockets', title: 'Wet hire dockets for plant hire' },
    { href: '/compare/civdocs-vs-docketbook', title: 'CivDocs vs DocketBook' },
    { href: '/plant-hire', title: 'Plant hire software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/glade-civil#article',
        headline:
          'Glade Civil case study: tracking machine profitability, servicing and float fees on Tier 1 grader work',
        description:
          'How Glade Civil, a Victorian Tier 1 wet hire grader specialist, moved off DocketBook to track machine profitability, servicing and float fees in CivDocs.',
        image: 'https://www.civdocs.com.au/images/case-studies/glade-civil/grader-uts-roadbase.jpg',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'Glade Civil' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/glade-civil',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Glade Civil',
            item: 'https://www.civdocs.com.au/case-studies/glade-civil',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What did Glade Civil use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Glade Civil used DocketBook before CivDocs. It didn't cover what they needed, because they use CivDocs for machine profitability and for servicing and maintenance.",
            },
          },
          {
            '@type': 'Question',
            name: 'How does CivDocs stop float fees being missed?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "When a machine moves between jobs, CivDocs flags it to the operator when they log their hours and asks if they want to add a float. The float goes on that day's docket and lands on the job ready to invoice.",
            },
          },
          {
            '@type': 'Question',
            name: 'How are UTS and GPS attachments charged in CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Operators add attachments like GPS and UTS in the logbook. Each attachment can be charged at a flat daily rate or an hourly rate, and it rolls onto the day docket, the job and the invoice.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long has Glade Civil used CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Glade Civil has used CivDocs since March 2026. The team has roughly 20 users and 15 machines.',
            },
          },
        ],
      },
    ],
  },
};
