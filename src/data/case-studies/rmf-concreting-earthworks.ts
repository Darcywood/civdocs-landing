import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const rmfConcretingEarthworks: CaseStudyData = {
  slug: 'rmf-concreting-earthworks',
  route: '/case-studies/rmf-concreting-earthworks',
  title: 'RMF Concreting & Earthworks Case Study: Job Cost Tracking | CivDocs',
  description:
    'How Riley at RMF Concreting & Earthworks tracks job costs between the earthworks and concrete sides of a project in CivDocs, with simple prestarts for the crew.',
  h1: 'RMF Concreting & Earthworks case study: seeing where the money is made between earthworks and concrete',
  heroSummary:
    "RMF Concreting & Earthworks runs both concreting and earthworks. Riley had no formal system before CivDocs. He uses CivDocs to track costs between the earthworks and concrete sides of a project, so he can see exactly where they're making money, and the crew logs prestarts in a few taps.",
  breadcrumbName: 'RMF Concreting & Earthworks',
  ogImage: '/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-1-curved-concrete-slab-pour.jpg',
  heroImage: {
    src: "/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-1-curved-concrete-slab-pour.jpg",
    alt: "Freshly poured curved concrete slab with formwork and bar chairs on a residential site",
    width: 1320,
    height: 1009,
    kind: "photo",
  },
  logo: {
    src: '/capability-statement/rmf.png',
    alt: 'RMF Concreting & Earthworks logo',
    width: 300,
    height: 300,
    kind: 'logo',
  },
  snapshot: [
    {
      label: 'Company',
      value: 'RMF Concreting & Earthworks (shown on civdocs.com.au as RMF Concreting and RMF Earthworx, the same business)',
    },
    { label: 'Contact', value: 'Riley (Riley Farrugia)' },
    { label: 'Segment', value: 'Civil contractor: concreting and earthworks' },
    { label: 'Replaced', value: 'Nothing. No formal system before CivDocs' },
    {
      label: 'Key features used',
      value: 'Job cost tracking, prestarts, free capability statement tool, free risk assessment tool',
    },
    {
      label: 'Key result',
      value:
        "Riley can track costs between the earthworks and concrete sides of a project and see exactly where they're making money",
    },
  ],
  sections: [
    {
      id: 'the-business',
      h2: 'The business',
      body: "RMF Concreting & Earthworks does both concreting and earthworks. On civdocs.com.au, Riley's quotes appear under both RMF Concreting and RMF Earthworx, which are the same business.",
    },
    {
      id: 'before-civdocs',
      h2: 'Before CivDocs',
      body: 'RMF Concreting & Earthworks had nothing in place before CivDocs. There was no formal system for tracking job costs across the two sides of the business.',
    },
    {
      id: 'how-rmf-concreting-earthworks-uses-civdocs',
      h2: 'How RMF Concreting & Earthworks uses CivDocs',
      body: "**Job cost tracking.** Riley uses [job cost tracking](/civil-contractors/job-cost-tracking) to see costs across the earthworks and concrete sides of a project. In CivDocs, a prestart locks the machine's rate to the job, so the day's hours are costed to the right job or project. On civil projects, the crew picks the project scope they worked on, so their hours go against that scope, and a day can be split across scopes. [Project budgets](/civil-contractors/project-budgets) show each project as on target, running hot or over budget.\n\n**Simple prestarts for the crew.** Crews do their [prestarts](/features/prestarts) on the phone: pick the machine and job, enter hours, work through the checklist and sign off. Riley says the blokes picked it up without needing a training day.\n\n**Free tools for tenders and site paperwork.** Riley has also used the free [capability statement](/capability-statement) tool and the free [risk assessment](/free-tools/risk-assessment) tool on civdocs.com.au.",
      images: [
        {
          src: "/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-1-curved-concrete-slab-pour.jpg",
          alt: "Freshly poured curved concrete slab with formwork and bar chairs on a residential site",
          width: 1320,
          height: 1009,
          kind: "photo",
        },
        {
          src: "/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-2-shed-apron-concrete-slab.jpg",
          alt: "Finished concrete apron slab in front of a three-bay shed",
          width: 1292,
          height: 980,
          kind: "photo",
        },
        {
          src: "/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-3-architectural-concrete-stairs.jpg",
          alt: "Architectural concrete stairs with a rendered concrete balustrade wall",
          width: 1320,
          height: 1372,
          kind: "photo",
        },
        caseStudyScreenshots.jobs,
        caseStudyScreenshots.dashboard,
        caseStudyScreenshots.prestarts,
      ],
    },
    {
      id: 'the-result',
      h2: 'The result',
      body: "Riley can track costs between the earthworks and concrete sides of a project, so he can see exactly where they're making money. The crew picked up logging hours without a training day.",
    },
  ],
  quotes: [
    {
      text: "Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.",
      attribution: 'Riley, RMF Concreting & Earthworks',
    },
    {
      text: "It's simple. Select the job, log the hours, submit. The blokes picked it up without needing a training day.",
      attribution: 'Riley, RMF Concreting & Earthworks',
    },
    {
      text: 'This is the first time our plant, projects and compliance were actually laid out properly in one document.',
      attribution: 'Riley, RMF Concreting & Earthworks, on the capability statement tool',
    },
    {
      text: 'Took about five minutes the first time. Saved us paying a consultant a few hundred bucks.',
      attribution: 'Riley, RMF Concreting & Earthworks, on the risk assessment tool',
    },
  ],
  faqHeading: 'Frequently asked questions',
  faqs: [
    {
      question: 'Are RMF Concreting and RMF Earthworx the same business?',
      answer: 'Yes. RMF Concreting and RMF Earthworx are the same business, called RMF Concreting & Earthworks.',
    },
    {
      question: 'How does RMF Concreting & Earthworks use CivDocs?',
      answer:
        "Riley uses CivDocs to track costs between the earthworks and concrete sides of a project, so he can see exactly where they're making money. The crew uses CivDocs to log hours and prestarts.",
    },
    {
      question: 'What did RMF Concreting & Earthworks use before CivDocs?',
      answer: 'Nothing. RMF Concreting & Earthworks had no formal system before CivDocs.',
    },
    {
      question: 'Did the crew need training to use CivDocs?',
      answer:
        'Riley says: "It\'s simple. Select the job, log the hours, submit. The blokes picked it up without needing a training day."',
    },
  ],
  relatedCaseStudies: [
    { href: '/case-studies/fogarty-earthmoving', title: 'Fogarty Earthmoving: seeing plant costs on each job while it runs' },
    { href: '/case-studies/jal-civil-earthworks', title: 'JAL Civil Earthworks: prestarts and day dockets off paper' },
    { href: '/case-studies', title: 'All case studies' },
  ],
  relatedFeatures: [
    { href: '/civil-contractors/job-cost-tracking', title: 'Job cost tracking' },
    { href: '/civil-contractors/project-budgets', title: 'Project budgets' },
    { href: '/features/prestarts', title: 'Prestarts' },
    { href: '/civil-contractors/timesheets', title: 'Civil contractor timesheets' },
    { href: '/capability-statement', title: 'Capability statement tool' },
    { href: '/free-tools/risk-assessment', title: 'Risk assessment tool' },
    { href: '/blog/civil-contractor-job-cost-tracking', title: 'Civil contractor job cost tracking guide' },
    { href: '/civil-contractors', title: 'Civil contractor software' },
    { href: '/industries/concreting', title: 'Concrete contractor software' },
    { href: '/best/civil-cost-tracking-software-australia', title: 'Best civil cost tracking software' },
  ],
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': 'https://www.civdocs.com.au/case-studies/rmf-concreting-earthworks#article',
        headline:
          'RMF Concreting & Earthworks case study: seeing where the money is made between earthworks and concrete',
        description:
          'How Riley at RMF Concreting & Earthworks tracks job costs between the earthworks and concrete sides of a project in CivDocs, with simple prestarts for the crew.',
        image: 'https://www.civdocs.com.au/images/case-studies/rmf-concreting-earthworks/rmf-photo-extra-1-curved-concrete-slab-pour.jpg',
        inLanguage: 'en-AU',
        datePublished: '2026-12-26',
        dateModified: '2026-12-26',
        author: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        publisher: { '@type': 'Organization', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
        about: { '@type': 'Organization', name: 'RMF Concreting & Earthworks' },
        mainEntityOfPage: 'https://www.civdocs.com.au/case-studies/rmf-concreting-earthworks',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'RMF Concreting & Earthworks',
            item: 'https://www.civdocs.com.au/case-studies/rmf-concreting-earthworks',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are RMF Concreting and RMF Earthworx the same business?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. RMF Concreting and RMF Earthworx are the same business, called RMF Concreting & Earthworks.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does RMF Concreting & Earthworks use CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Riley uses CivDocs to track costs between the earthworks and concrete sides of a project, so he can see exactly where they're making money. The crew uses CivDocs to log hours and prestarts.",
            },
          },
          {
            '@type': 'Question',
            name: 'What did RMF Concreting & Earthworks use before CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Nothing. RMF Concreting & Earthworks had no formal system before CivDocs.',
            },
          },
          {
            '@type': 'Question',
            name: 'Did the crew need training to use CivDocs?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Riley says: "It\'s simple. Select the job, log the hours, submit. The blokes picked it up without needing a training day."',
            },
          },
        ],
      },
    ],
  },
};
