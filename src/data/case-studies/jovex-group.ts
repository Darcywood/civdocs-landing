import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const jovexGroup: CaseStudyData = {
  slug: 'jovex-group',
  route: '/case-studies/jovex-group',
  title: 'Jovex Group Case Study: Truck Load Tracking and Invoicing | CivDocs',
  description:
    'How Nikola at Jovex Group uses CivDocs truck load tracking, prestarts, logbooks, materials and charges, and invoicing to keep track of the crew and bill easily.',
  h1: 'Jovex Group case study: truck loads, materials and invoicing in one place',
  heroSummary:
    'Jovex Group is a plant hire business that had no system before CivDocs. Nikola uses CivDocs for truck load tracking, prestarts, logbooks, invoicing, and materials and charges. It makes invoicing much easier for him, and he can keep track of where everyone is across jobs.',
  breadcrumbName: 'Jovex Group',
  ogImage: '/logos-testomonials/10.png',
  logo: {
    src: '/logos-testomonials/10.png',
    alt: 'Jovex Group logo',
    width: 1500,
    height: 1000,
    kind: 'logo',
  },
  snapshot: [
    { label: 'Company', value: 'Jovex Group' },
    { label: 'Contact', value: 'Nikola (Nik Jovanovic)' },
    { label: 'Segment', value: 'Plant hire' },
    { label: 'Fleet and crew', value: '9 users, 8 machines, mostly small excavators from 1.7T to 10T' },
    { label: 'CivDocs usage (last 90 days)', value: '165 dockets, 205 logbooks, 214 prestarts, 194 timesheets' },
    { label: 'Replaced', value: 'Nothing. No formal system before CivDocs' },
    { label: 'Key features used', value: 'Truck load tracking, prestarts, logbooks, invoicing, materials and charges' },
    {
      label: 'Key result',
      value: 'Much easier for Nikola to do his invoicing and keep track of where everyone is',
    },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: 'Jovex Group is a plant hire business run by Nikola. The team has 9 users and 8 machines in CivDocs, mostly small excavators from 1.7T to 10T.',
    },
    {
      id: 'before-civdocs',
      h2: 'Before CivDocs',
      body: 'Jovex Group had nothing in place before CivDocs. There was no formal system for tracking truck loads or invoicing them.',
    },
    {
      id: 'how-jovex-group-uses-civdocs',
      h2: 'How Jovex Group uses CivDocs',
      body: "**Truck load tracking.** In [truck tracking](/features/truck-tracking), the truck captain or drivers add trucks by number plate and the materials they're carting, then tap Add load for every load. Each load records tonnes or cubic metres and is time stamped, and the docket can be attached as a photo. On plant hire jobs, each load is calculated from the truck's capacity and put onto the job as a charge under materials and charges, ready to invoice at the end of the month. At the end of the day, a PDF or CSV summary per truck can be exported. See [truck loads for earthmoving](/industries/earthmoving/truck-loads).\n\n**Materials and charges.** [Materials and charges](/features/jobs/materials-and-charges) covers anything that's a material or a charge, priced per tonne, per item, per load or however the business charges. Once it's turned on for a job, the operator gets an Add materials and charges button in the logbook. What they add goes onto that day's docket for the supervisor to sign and onto the job for invoicing, so loads of material stop getting missed.\n\n**Prestarts and logbooks.** Operators do their [prestart](/features/prestarts) and log their hours in the [logbook](/features/logbook), then the supervisor signs off and the [day docket](/features/logbook/day-dockets) is created. In the last 90 days the team logged 214 prestarts and 205 logbooks.\n\n**Invoicing.** Everything logged on a job, including logbook days, materials and charges, and loads charged through truck tracking, can be pulled into [invoicing](/features/invoicing) by date range.",
      images: [
        caseStudyScreenshots.truckTracking,
        caseStudyScreenshots.invoicing,
        caseStudyScreenshots.prestarts,
      ],
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: "Nikola says it's so much easier to do his invoicing and to keep track of where everyone is across jobs. Because prestarts, logbooks, loads and materials are all logged in CivDocs, he can see what's happening on each job without chasing paperwork.",
    },
  ],
  quotes: [
    {
      text: 'I can actually see how many loads my trucks are doing, and invoicing off it is straightforward now.',
      attribution: 'Nikola, Jovex Group',
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'What did Jovex Group use before CivDocs?',
      answer: 'Nothing. Jovex Group had no formal system before CivDocs for tracking truck loads or invoicing them.',
    },
    {
      question: 'How does truck load tracking work in CivDocs?',
      answer:
        'The truck captain or drivers add trucks by number plate and tap Add load for every load. Each load records tonnes or cubic metres with a time stamp, and on plant hire jobs it is charged to the job under materials and charges, ready to invoice.',
    },
    {
      question: 'What are materials and charges in CivDocs?',
      answer:
        'Materials and charges are any material or extra charge, priced per tonne, per item, per load or however the business charges. Operators add them in the logbook, and they go onto the day docket for sign-off and onto the job for invoicing.',
    },
    {
      question: 'What does Jovex Group use CivDocs for?',
      answer:
        'Jovex Group uses CivDocs for truck load tracking, prestarts, logbooks, invoicing, and materials and charges. Nikola says it makes invoicing much easier and helps him keep track of where everyone is.',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/fogarty-earthmoving', title: 'Fogarty Earthmoving: truck tracking dockets and scope tracking' },
    { href: '/case-studies/hlm-earthworks', title: 'HLM Earthworks: end-of-month invoicing in 20 minutes' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/features/truck-tracking', title: 'Truck tracking' },
    { href: '/industries/earthmoving/truck-loads', title: 'Truck loads for earthmoving' },
    { href: '/industries/trucks-and-haulage/load-tracking', title: 'Load tracking for trucks and haulage' },
    { href: '/features/jobs/materials-and-charges', title: 'Materials and charges' },
    { href: '/features/prestarts', title: 'Prestarts' },
    { href: '/features/logbook', title: 'Logbook' },
    { href: '/features/logbook/day-dockets', title: 'Day dockets' },
    { href: '/features/invoicing', title: 'Invoicing' },
    { href: '/features/jobs', title: 'Jobs' },
    { href: '/plant-hire', title: 'Plant hire software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/jovex-group#article',
        headline: 'Jovex Group case study: truck loads, materials and invoicing in one place',
        description:
          'How Nikola at Jovex Group uses CivDocs truck load tracking, prestarts, logbooks, materials and charges, and invoicing to keep track of the crew and bill easily.',
        image: 'https://www.civdocs.com.au/logos-testomonials/10.png',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'Jovex Group' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/jovex-group',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Jovex Group',
            item: 'https://www.civdocs.com.au/case-studies/jovex-group',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What did Jovex Group use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Nothing. Jovex Group had no formal system before CivDocs for tracking truck loads or invoicing them.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does truck load tracking work in CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The truck captain or drivers add trucks by number plate and tap Add load for every load. Each load records tonnes or cubic metres with a time stamp, and on plant hire jobs it is charged to the job under materials and charges, ready to invoice.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are materials and charges in CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Materials and charges are any material or extra charge, priced per tonne, per item, per load or however the business charges. Operators add them in the logbook, and they go onto the day docket for sign-off and onto the job for invoicing.',
            },
          },
          {
            '@type': 'Question',
            name: 'What does Jovex Group use CivDocs for?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Jovex Group uses CivDocs for truck load tracking, prestarts, logbooks, invoicing, and materials and charges. Nikola says it makes invoicing much easier and helps him keep track of where everyone is.',
            },
          },
        ],
      },
    ],
  },
};
