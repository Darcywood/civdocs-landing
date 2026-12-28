import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const fogartyEarthmoving: CaseStudyData = {
  slug: 'fogarty-earthmoving',
  route: '/case-studies/fogarty-earthmoving',
  title: 'Fogarty Earthmoving Case Study: No More Missed Attachments or Float Fees | CivDocs',
  description:
    'How Morgan at Fogarty Earthmoving moved off a paper docket book, stopped missing attachments and float fees, and tracks plant costs, scopes and progress claims.',
  h1: 'Fogarty Earthmoving case study: no more missed attachments and float fees',
  heroSummary:
    "Fogarty Earthmoving used a paper docket book before CivDocs and kept missing attachments and float fees on invoices. Since March 2026, Morgan has used CivDocs, and those charges aren't getting missed anymore. On internal jobs, Fogarty also uses progress claims, truck tracking dockets and scope tracking, and Morgan can see what each machine is costing on each job while it's still running.",
  breadcrumbName: 'Fogarty Earthmoving',
  ogImage: '/homepage_logos/5.png',
  since: 'March 2026',
  logo: {
    src: '/homepage_logos/5.png',
    alt: 'Fogarty Earthmoving logo',
    width: 1563,
    height: 1563,
    kind: 'logo',
  },
  snapshot: [
    { label: 'Company', value: 'Fogarty Earthmoving' },
    { label: 'Contact', value: 'Morgan (Morgan Fogarty)' },
    { label: 'Segment', value: 'Plant hire and earthmoving' },
    { label: 'Using CivDocs since', value: 'March 2026' },
    { label: 'Replaced', value: 'Paper docket book' },
    {
      label: 'Key features used',
      value: 'Attachments, float fees, invoicing, progress claims, truck tracking dockets, scope tracking',
    },
    {
      label: 'Key result',
      value:
        'Attachments and float fees are no longer missed, and plant costs on each job are visible while the job is still running',
    },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: 'Fogarty Earthmoving is a plant hire and earthmoving business run by Morgan. They run machines across multiple jobs at once, and also do internal jobs.',
    },
    {
      id: 'the-challenge-before-civdocs',
      h2: 'The challenge before CivDocs',
      body: 'Before CivDocs, Fogarty Earthmoving used a paper docket book. Attachments and float fees kept getting missed on invoices. With machines spread across multiple jobs, Morgan had no idea where plant costs were landing until the job was done.',
    },
    {
      id: 'how-fogarty-earthmoving-uses-civdocs',
      h2: 'How Fogarty Earthmoving uses CivDocs',
      body: "**Attachments.** Operators add [attachments](/features/plant-and-equipment/attachments) themselves in the logbook each time they use them. Each attachment can be charged at a flat daily rate or an hourly rate, and it rolls onto the day docket, the job and the invoice, which stops attachment hours going uncharged.\n\n**Float fees.** When a machine moves between jobs, [float fees](/features/plant-and-equipment/float-fees) in CivDocs flags it to the operator when they log their hours and asks if they want to add a float. The float goes on that day's docket, creates its own receipt and lands on the job ready to invoice.\n\n**Invoicing.** Everything logged on the job, including hours, attachments and floats, can be pulled into [invoicing](/features/invoicing) by date range. Morgan says CivDocs makes sure he never forgets to invoice hours or attachments.\n\n**Internal jobs: progress claims, truck tracking dockets and scopes.** On internal jobs, Fogarty uses progress claims, truck tracking dockets and scope tracking.\n- **Scopes and job costs.** On civil projects, hours, materials and charges, and truck loads land against the project and its scopes, so costs are tracked by scope. See [job cost tracking](/civil-contractors/job-cost-tracking).\n- **Truck tracking dockets.** In [truck tracking](/features/truck-tracking), each load is logged against a truck by number plate, with tonnes or cubic metres, a time stamp and an optional docket photo. On civil projects, each load lands on the project scope as a cost and comes off the quantity still to come in. See [loads to project quantities](/features/truck-tracking/loads-to-project-quantities).\n- **Progress claims.** The dashboard shows work done but not yet claimed on each project, so a claim doesn't get missed. See [ready to claim and invoice](/features/dashboard/ready-to-claim-and-invoice). Hourly work on a project can also be invoiced separately from progress claims ([invoicing civil projects](/features/invoicing/civil-projects)).",
      images: [
        caseStudyScreenshots.attachments,
        caseStudyScreenshots.floatFees,
        caseStudyScreenshots.truckTracking,
      ],
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: "Fogarty Earthmoving is no longer missing attachments and float fees. Morgan can see exactly what each machine is costing on each job while it's still running, instead of finding out after the job was done.",
    },
  ],
  quotes: [
    {
      text: "Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.",
      attribution: 'Morgan, Fogarty Earthmoving',
    },
    {
      text: "We run machines across multiple jobs at once and I had no idea where plant costs were landing until the job was done. CivDocs fixed that. Now I can see exactly what each machine is costing on each job while it's still running.",
      attribution: 'Morgan, Fogarty Earthmoving',
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'What did Fogarty Earthmoving use before CivDocs?',
      answer: 'Fogarty Earthmoving used a paper docket book and kept missing attachments and float fees on invoices.',
    },
    {
      question: 'How does CivDocs stop attachments and float fees being missed?',
      answer:
        'Operators add attachments in the logbook, and they roll onto the day docket, the job and the invoice. When a machine moves between jobs, CivDocs flags it to the operator and asks if they want to add a float, which then goes on the docket and the job ready to invoice.',
    },
    {
      question: 'What does Fogarty Earthmoving use CivDocs for on internal jobs?',
      answer: 'On internal jobs, Fogarty Earthmoving uses progress claims, truck tracking dockets and scope tracking.',
    },
    {
      question: 'How long has Fogarty Earthmoving used CivDocs?',
      answer: 'Fogarty Earthmoving has used CivDocs since March 2026.',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/glade-civil', title: 'Glade Civil: float fees flagged when a machine moves site' },
    { href: '/case-studies/jovex-group', title: 'Jovex Group: truck load tracking and invoicing' },
    { href: '/case-studies/rmf-concreting-earthworks', title: 'RMF Concreting & Earthworks: job cost tracking' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/features/plant-and-equipment/attachments', title: 'Attachments' },
    { href: '/features/plant-and-equipment/float-fees', title: 'Float fees' },
    { href: '/features/invoicing', title: 'Invoicing' },
    { href: '/civil-contractors/job-cost-tracking', title: 'Job cost tracking' },
    { href: '/features/truck-tracking', title: 'Truck tracking' },
    { href: '/features/truck-tracking/loads-to-project-quantities', title: 'Loads to project quantities' },
    { href: '/features/dashboard/ready-to-claim-and-invoice', title: 'Ready to claim and invoice' },
    { href: '/features/invoicing/civil-projects', title: 'Invoicing civil projects' },
    { href: '/industries/earthmoving/machine-hours', title: 'Machine hours for earthmoving' },
    { href: '/plant-hire', title: 'Plant hire software' },
    { href: '/best/civil-cost-tracking-software-australia', title: 'Best civil cost tracking software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/fogarty-earthmoving#article',
        headline: 'Fogarty Earthmoving case study: no more missed attachments and float fees',
        description:
          'How Morgan at Fogarty Earthmoving moved off a paper docket book, stopped missing attachments and float fees, and tracks plant costs, scopes and progress claims.',
        image: 'https://www.civdocs.com.au/homepage_logos/5.png',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'Fogarty Earthmoving' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/fogarty-earthmoving',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Fogarty Earthmoving',
            item: 'https://www.civdocs.com.au/case-studies/fogarty-earthmoving',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What did Fogarty Earthmoving use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Fogarty Earthmoving used a paper docket book and kept missing attachments and float fees on invoices.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does CivDocs stop attachments and float fees being missed?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Operators add attachments in the logbook, and they roll onto the day docket, the job and the invoice. When a machine moves between jobs, CivDocs flags it to the operator and asks if they want to add a float, which then goes on the docket and the job ready to invoice.',
            },
          },
          {
            '@type': 'Question',
            name: 'What does Fogarty Earthmoving use CivDocs for on internal jobs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'On internal jobs, Fogarty Earthmoving uses progress claims, truck tracking dockets and scope tracking.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long has Fogarty Earthmoving used CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Fogarty Earthmoving has used CivDocs since March 2026.',
            },
          },
        ],
      },
    ],
  },
};
