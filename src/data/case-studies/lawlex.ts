import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const lawlex: CaseStudyData = {
  slug: "lawlex",
  route: "/case-studies/lawlex",
  title: "Lawlex Case Study: Payroll with Employment Hero and QuickBooks Invoicing | CivDocs",
  description: "How Glenn at Lawlex moved off paper docket books to CivDocs, linking the logbook with Employment Hero for payroll and machines to QuickBooks products and services for invoicing.",
  h1: "Lawlex case study: accurate employee hours, with payroll through Employment Hero and invoicing through QuickBooks",
  heroSummary: "Lawlex runs plant hire across excavators, graders, tippers, truck and dogs, and posi tracks, including civil and rail corridor work. Before CivDocs they used paper docket books, and it was really hard to keep track of employee hours accurately. With CivDocs, Lawlex links Employment Hero with the logbook so payroll is fast and straightforward, and links their machines to their QuickBooks products and services so invoicing is quick and accurate.",
  breadcrumbName: "Lawlex",
  ogImage: "/images/case-studies/lawlex/lawlex-photo-3-rail-corridor-grader-trimble-gps.jpg",
  heroImage: {
    src: "/images/case-studies/lawlex/lawlex-photo-3-rail-corridor-grader-trimble-gps.jpg",
    alt: "View from the cab of a Trimble Earthworks GPS display, with a grader working a rail corridor ahead",
    width: 1268,
    height: 1625,
    kind: "photo",
  },
  snapshot: [
    {
      label: "Company",
      value: "Lawlex",
    },
    {
      label: "Contact",
      value: "Glenn",
    },
    {
      label: "Segment",
      value: "Plant hire: excavators, graders, tippers, truck and dogs, and posi tracks, on civil and rail corridor works",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 5 users, 17 machines and 2 projects",
    },
    {
      label: "Replaced",
      value: "Paper docket books",
    },
    {
      label: "Key features used",
      value: "Logbook, payroll linked with Employment Hero, machines linked to QuickBooks products and services, invoicing",
    },
    {
      label: "Key result",
      value: "Employee hours are tracked accurately, payroll through Employment Hero is fast and straightforward, and invoicing through QuickBooks is quick and accurate",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "Lawlex is a plant hire business running excavators, graders, tippers, truck and dogs, and posi tracks on civil and rail corridor works. The fleet in CivDocs has 17 machines, including rollers from 3 to 14 tonne, a 15 tonne excavator with GPS and an articulated dump truck.",
      images: [
        {
          src: "/images/case-studies/lawlex/lawlex-photo-1-cat-excavator-hillside.jpg",
          alt: "CAT excavator cutting into a hillside",
          width: 1270,
          height: 669,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, Lawlex used paper docket books. The biggest headache was that it was really hard to keep track of employee hours accurately from paper docket books.",
    },
    {
      id: "how-lawlex-uses-civdocs",
      h2: "How Lawlex uses CivDocs",
      body: "**Hours logged in the logbook.** Operators do their prestart and log their hours in the [logbook](/features/logbook), and the supervisor signs off on the phone, or by SMS or email if he's off site. The hours are recorded as they're worked, instead of being read back off paper docket books later.\n\n**Payroll with Employment Hero.** Lawlex uses Employment Hero linked up with the CivDocs logbook, so payroll is fast and straightforward. In CivDocs, QuickBooks payroll connects using an API key from the QuickBooks payroll side (Employment Hero), and once the supervisor or admin signs off, the hours push through and land as a draft timesheet for the office to check. See [payroll](/features/payroll) and [QuickBooks payroll](/integrations/quickbooks/payroll).\n\n**Invoicing with QuickBooks.** Lawlex links their machines directly to their QuickBooks products and services, so invoicing is quick, easy and accurate. In [invoicing](/features/invoicing), Add line item pulls up everything on the job that can be invoiced, and the invoice syncs to QuickBooks as a draft with the day dockets attached.",
      images: [
        {
          src: "/images/case-studies/lawlex/lawlex-photo-2-sunset-truck-and-dog-excavator.jpg",
          alt: "Kenworth truck and dog tipper being loaded by a CAT excavator at sunset",
          width: 1320,
          height: 1570,
          kind: "photo",
        },
        caseStudyScreenshots.payroll,
        {
          src: "/images/case-studies/lawlex/lawlex-photo-4-kenworth-tipper-cat-posi-track.jpg",
          alt: "Kenworth tipper unloading beside a CAT posi track",
          width: 1320,
          height: 1720,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "Lawlex has moved off paper docket books, so employee hours are tracked accurately in CivDocs. With Employment Hero linked to the logbook, payroll is fast and straightforward, and with machines linked to their QuickBooks products and services, invoicing is quick, easy and accurate.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did Lawlex use before CivDocs?",
      answer: "Lawlex used paper docket books before CivDocs, and it was really hard to keep track of employee hours accurately from them.",
    },
    {
      question: "Does CivDocs work with Employment Hero for payroll?",
      answer: "Yes. Lawlex uses Employment Hero linked up with the CivDocs logbook so payroll is fast and straightforward. QuickBooks payroll connects to CivDocs using an API key from the QuickBooks payroll side (Employment Hero).",
    },
    {
      question: "How does Lawlex invoice through QuickBooks with CivDocs?",
      answer: "Lawlex links their machines directly to their QuickBooks products and services, so invoicing is quick, easy and accurate. Invoices built in CivDocs sync to QuickBooks as a draft, with the day dockets attached.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/barcon-earthworks",
      title: "Barcon Earthworks: accurate hours, faster invoicing and payroll sync",
    },
    {
      href: "/case-studies/campbell-earthmoving",
      title: "Campbell Earthmoving: admin down to 2 hours a week",
    },
    {
      href: "/case-studies/castle-equipment",
      title: "Castle Equipment: quarry loads, logbooks and fewer hour disputes",
    },
    {
      href: "/case-studies",
      title: "All case studies",
    },
  ],
  relatedFeatures: [
    {
      href: "/features/logbook",
      title: "Logbook",
    },
    {
      href: "/features/payroll",
      title: "Payroll",
    },
    {
      href: "/integrations/quickbooks",
      title: "QuickBooks integration",
    },
    {
      href: "/integrations/quickbooks/payroll",
      title: "QuickBooks payroll",
    },
    {
      href: "/features/invoicing",
      title: "Invoicing",
    },
    {
      href: "/plant-hire",
      title: "Plant hire software",
    },
  ],
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.civdocs.com.au/case-studies/lawlex#article",
        headline: "Lawlex case study: accurate employee hours, with payroll through Employment Hero and invoicing through QuickBooks",
        description: "How Glenn at Lawlex moved off paper docket books to CivDocs, linking the logbook with Employment Hero for payroll and machines to QuickBooks products and services for invoicing.",
        inLanguage: "en-AU",
        datePublished: "2026-12-26",
        dateModified: "2026-12-26",
        author: {
          "@type": "Organization",
          name: "CivDocs",
          url: "https://www.civdocs.com.au",
        },
        publisher: {
          "@type": "Organization",
          name: "CivDocs",
          url: "https://www.civdocs.com.au",
        },
        about: {
          "@type": "Organization",
          name: "Lawlex",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/lawlex",
        image: "https://www.civdocs.com.au/images/case-studies/lawlex/lawlex-photo-3-rail-corridor-grader-trimble-gps.jpg",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.civdocs.com.au",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Case studies",
            item: "https://www.civdocs.com.au/case-studies",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Lawlex",
            item: "https://www.civdocs.com.au/case-studies/lawlex",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did Lawlex use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Lawlex used paper docket books before CivDocs, and it was really hard to keep track of employee hours accurately from them.",
            },
          },
          {
            "@type": "Question",
            name: "Does CivDocs work with Employment Hero for payroll?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Lawlex uses Employment Hero linked up with the CivDocs logbook so payroll is fast and straightforward. QuickBooks payroll connects to CivDocs using an API key from the QuickBooks payroll side (Employment Hero).",
            },
          },
          {
            "@type": "Question",
            name: "How does Lawlex invoice through QuickBooks with CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Lawlex links their machines directly to their QuickBooks products and services, so invoicing is quick, easy and accurate. Invoices built in CivDocs sync to QuickBooks as a draft, with the day dockets attached.",
            },
          },
        ],
      },
    ],
  },
};
