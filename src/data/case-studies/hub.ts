import type { CaseStudyHubGroup } from '@/data/case-studies/types';

export const CASE_STUDIES_HUB_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://www.civdocs.com.au/case-studies#webpage',
      url: 'https://www.civdocs.com.au/case-studies',
      name: 'CivDocs Case Studies: Civil and Plant Hire Customers',
      description:
        'Real CivDocs customers across Australia, from grader hire to earthworks and traffic services, and how they run dockets, prestarts, invoicing and payroll.',
      inLanguage: 'en-AU',
      isPartOf: { '@type': 'WebSite', name: 'CivDocs', url: 'https://www.civdocs.com.au' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Glade Civil', url: 'https://www.civdocs.com.au/case-studies/glade-civil' },
          { '@type': 'ListItem', position: 2, name: 'HLM Earthworks', url: 'https://www.civdocs.com.au/case-studies/hlm-earthworks' },
          { '@type': 'ListItem', position: 3, name: 'Jovex Group', url: 'https://www.civdocs.com.au/case-studies/jovex-group' },
          { '@type': 'ListItem', position: 4, name: 'Elev8 Earthworks', url: 'https://www.civdocs.com.au/case-studies/elev8-earthworks' },
          {
            '@type': 'ListItem',
            position: 5,
            name: "Bono's Excavations and Tableland Traffic Services",
            url: 'https://www.civdocs.com.au/case-studies/bonos-excavations',
          },
          { '@type': 'ListItem', position: 6, name: 'Campbell Earthmoving', url: 'https://www.civdocs.com.au/case-studies/campbell-earthmoving' },
          {
            '@type': 'ListItem',
            position: 7,
            name: 'RMF Concreting & Earthworks',
            url: 'https://www.civdocs.com.au/case-studies/rmf-concreting-earthworks',
          },
          { '@type': 'ListItem', position: 8, name: 'Fogarty Earthmoving', url: 'https://www.civdocs.com.au/case-studies/fogarty-earthmoving' },
          { '@type': 'ListItem', position: 9, name: 'JAL Civil Earthworks', url: 'https://www.civdocs.com.au/case-studies/jal-civil-earthworks' },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.civdocs.com.au' },
        { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.civdocs.com.au/case-studies' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Are these real CivDocs customers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes. Every company on this page is a CivDocs customer, and every quote is one they gave and that already appears on civdocs.com.au, apart from Jackson's G2 review, which is linked from the Elev8 Earthworks case study.",
          },
        },
        {
          '@type': 'Question',
          name: 'What did these businesses use before CivDocs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Most used paper docket books, paper logbooks or Excel spreadsheets. Jovex Group and RMF Concreting & Earthworks had no formal system before CivDocs. Bono's Excavations had tried other systems, but the office staff and the crew on the ground didn't want to use them.",
          },
        },
        {
          '@type': 'Question',
          name: 'How much admin time can CivDocs save?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It depends on the business. Ryan at Campbell Earthmoving says payroll and invoicing cut their admin from around 30 hours a week to 2 hours. Harry at HLM Earthworks says end-of-month invoicing takes 20 minutes, not half a day.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does CivDocs work for both plant hire and civil contractors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. CivDocs has a plant hire view for hourly hire work and day dockets, and a civil contractor view for projects, job costs and progress claims. Fogarty Earthmoving uses progress claims and scope tracking on its internal jobs.',
          },
        },
        {
          '@type': 'Question',
          name: 'How much does CivDocs cost?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pricing is custom for each business, based on its size, crew, fleet and the modules it needs. Book a call or start a free trial to talk it through.',
          },
        },
      ],
    },
  ],
};

export const caseStudiesHubGroups: CaseStudyHubGroup[] = [
  {
    heading: 'Plant hire and grader hire',
    cards: [
      {
        href: '/case-studies/glade-civil',
        company: 'Glade Civil',
        image: {
          src: '/images/case-studies/glade-civil/grader-uts-roadbase.jpg',
          alt: 'Glade Civil branded CAT grader with UTS mast trimming road base',
          width: 1320,
          height: 1285,
        },
        label: 'Tier 1 wet hire grader specialist, Victoria',
        since: 'March 2026',
        facts: '19 users, 15 machines',
        summary:
          'Moved off DocketBook to track machine profitability, servicing and maintenance, with float fees flagged to the operator when a machine moves site.',
        quote: 'Perfect for tracking UTS/GPS and float movements.',
        attribution: 'Reece, Glade Civil',
      },
      {
        href: '/case-studies/elev8-earthworks',
        company: 'Elev8 Earthworks',
        image: {
          src: '/images/case-studies/elev8-earthworks/grader-warehouse-branded.jpg',
          alt: 'Elev8 Earthworks branded CAT grader inside a large industrial warehouse build',
          width: 1320,
          height: 1330,
        },
        label: 'Final trim grader hire',
        since: 'May 2026',
        facts: 'a grader and a posi track, 8 machines in CivDocs',
        summary:
          'Moved off paper docket books, so nothing has to be typed into Xero by hand and statements stop going missing.',
        quote: 'My bookkeeper loves it.',
        attribution: 'Jacko, Elev8 Earthworks',
        badge: '5-star review on G2',
      },
      {
        href: '/case-studies/jovex-group',
        company: 'Jovex Group',
        image: {
          src: '/logos-testomonials/10.png',
          alt: 'Jovex Group logo',
          width: 1500,
          height: 1000,
          kind: 'logo',
        },
        label: 'Plant hire',
        facts: '9 users, 8 machines',
        summary:
          'Started on CivDocs with no system before it, and uses truck load tracking, prestarts, logbooks, invoicing, and materials and charges.',
        quote: 'I can actually see how many loads my trucks are doing, and invoicing off it is straightforward now.',
        attribution: 'Nikola, Jovex Group',
      },
      {
        href: '/case-studies/campbell-earthmoving',
        company: 'Campbell Earthmoving',
        image: {
          src: '/homepage_logos/6.png',
          alt: 'Campbell Earthmoving logo',
          width: 1563,
          height: 1563,
          kind: 'logo',
        },
        label: 'Plant hire and earthmoving',
        since: 'May 2026',
        facts: '3 users, 6 machines',
        summary:
          'Moved off Excel spreadsheets and paper dockets. Payroll and invoicing brought admin down from around 30 hours a week to 2.',
        quote:
          'CivDocs saves us around 30 hours of admin every week, I can spend that time on site instead of stuck behind a desk.',
        attribution: 'Ryan, Campbell Earthmoving',
      },
      {
        href: '/case-studies/fogarty-earthmoving',
        company: 'Fogarty Earthmoving',
        image: {
          src: '/homepage_logos/5.png',
          alt: 'Fogarty Earthmoving logo',
          width: 1563,
          height: 1563,
          kind: 'logo',
        },
        label: 'Plant hire and earthmoving',
        since: 'March 2026',
        summary:
          'Moved off a paper docket book and stopped missing attachments and float fees. Uses progress claims, truck tracking dockets and scope tracking on internal jobs.',
        quote:
          "Makes it easy to keep track of where I've been working, and makes sure I never forget to invoice hours or attachments.",
        attribution: 'Morgan, Fogarty Earthmoving',
      },
    ],
  },
  {
    heading: 'Earthworks and civil contracting',
    cards: [
      {
        href: '/case-studies/hlm-earthworks',
        company: 'HLM Earthworks',
        image: {
          src: '/images/case-studies/hlm-earthworks/hlm-photo-1-hx145-excavator-site.jpg',
          alt: 'HLM Earthworks branded Hyundai HX145CR excavator on a sandy civil site',
          width: 2400,
          height: 1800,
        },
        label: 'Bulk earthworks, civil construction and plant hire, Ipswich QLD',
        since: 'March 2026',
        facts: '6 users, 13 machines',
        summary:
          'Moved off paper logbooks to prestarts, logbooks and project cost tracking, with end-of-month invoicing synced to Xero.',
        quote: 'End of month invoicing takes 20 minutes, not half a day.',
        attribution: 'Harry, HLM Earthworks',
      },
      {
        href: '/case-studies/bonos-excavations',
        company: "Bono's Excavations and Tableland Traffic Services",
        image: {
          src: '/images/case-studies/bonos-excavations/bonos-photo-1-cat-grader-gps-front-mountain.jpg',
          alt: 'Cat grader with GPS mast trimming a gravel road on the Atherton Tablelands',
          width: 2500,
          height: 1875,
        },
        label: 'Excavation, earthmoving and traffic services, Atherton Tablelands QLD',
        facts:
          "84 users, 44 machines, and over 8,300 logged dockets, prestarts, and timesheets across both companies",
        summary:
          "Tried other systems that the office and the crew on the ground didn't want to use. With CivDocs, everyone across both companies picked it up quickly.",
        quote: "Out of everything we've tried, CivDocs is the best system out there.",
        attribution: "Cirsty, Bono's Excavations",
      },
      {
        href: '/case-studies/rmf-concreting-earthworks',
        company: 'RMF Concreting & Earthworks',
        image: {
          src: '/capability-statement/rmf.png',
          alt: 'RMF Concreting & Earthworks logo',
          width: 300,
          height: 300,
          kind: 'logo',
        },
        label: 'Concreting and earthworks',
        summary:
          'Tracks job costs between the earthworks and concrete sides of a project, with simple prestarts for the crew and the free capability statement and risk assessment tools.',
        quote:
          "Being able to track costs between the earthworks and concrete sides of a project, so I can see exactly where we're making money.",
        attribution: 'Riley, RMF Concreting & Earthworks',
      },
      {
        href: '/case-studies/jal-civil-earthworks',
        company: 'JAL Civil Earthworks',
        image: {
          src: '/images/case-studies/jal-civil-earthworks/jal-02-kobelco-branded.jpg',
          alt: 'Operator beside the JAL-02 Kobelco excavator with JAL Civil Earthworks branding',
          width: 1307,
          height: 1714,
        },
        label: 'Civil contractor and earthworks',
        since: 'January 2026',
        facts: '11 users, 4 machines, 848 prestarts, 764 dockets',
        summary:
          'Moved off paper dockets and paper prestarts to digital prestarts, day dockets and a service and maintenance history for each machine.',
        quote:
          'Pre-start paperwork used to take ages every morning. CivDocs makes it quick and supervisors get reports instantly.',
        attribution: 'John Lynch, JAL Civil Earthworks',
      },
    ],
  },
];

export const caseStudiesHubFaqs = [
  {
    question: 'Are these real CivDocs customers?',
    answer:
      "Yes. Every company on this page is a CivDocs customer, and every quote is one they gave and that already appears on civdocs.com.au, apart from Jackson's G2 review, which is linked from the Elev8 Earthworks case study.",
  },
  {
    question: 'What did these businesses use before CivDocs?',
    answer:
      "Most used paper docket books, paper logbooks or Excel spreadsheets. Jovex Group and RMF Concreting & Earthworks had no formal system before CivDocs. Bono's Excavations had tried other systems, but the office staff and the crew on the ground didn't want to use them.",
  },
  {
    question: 'How much admin time can CivDocs save?',
    answer:
      'It depends on the business. Ryan at Campbell Earthmoving says payroll and invoicing cut their admin from around 30 hours a week to 2 hours. Harry at HLM Earthworks says end-of-month invoicing takes 20 minutes, not half a day.',
  },
  {
    question: 'Does CivDocs work for both plant hire and civil contractors?',
    answer:
      'Yes. CivDocs has a plant hire view for hourly hire work and day dockets, and a civil contractor view for projects, job costs and progress claims. Fogarty Earthmoving uses progress claims and scope tracking on its internal jobs.',
  },
  {
    question: 'How much does CivDocs cost?',
    answer:
      'Pricing is custom for each business, based on its size, crew, fleet and the modules it needs. [Book a call](/book) or [start a free trial](/start-trial) to talk it through.',
  },
];
