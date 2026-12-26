import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const barconEarthworks: CaseStudyData = {
  slug: "barcon-earthworks",
  route: "/case-studies/barcon-earthworks",
  title: "Barcon Earthworks Case Study: Accurate Hours, Faster Invoicing and Payroll Sync | CivDocs",
  description: "How Fabian at Barcon Earthworks moved off paper docket books to CivDocs for accurate hour tracking, faster invoicing and payroll syncing straight through.",
  h1: "Barcon Earthworks case study: accurate hours, faster invoicing and payroll that syncs straight through",
  heroSummary: "Barcon Earthworks is a plant hire business run by Fabian Barbaro. Before CivDocs they weren't using any system, just paper docket books. The main headaches were invoicing and accurately tracking hours. With CivDocs, Barcon tracks hours accurately, invoices faster, and payroll syncs straight through.",
  breadcrumbName: "Barcon Earthworks",
  ogImage: "/images/case-studies/barcon-earthworks/barcon-earthworks-photo-3-kobelco-sk135sr-excavator-gps.jpg",
  heroImage: {
    src: "/images/case-studies/barcon-earthworks/barcon-earthworks-photo-3-kobelco-sk135sr-excavator-gps.jpg",
    alt: "Kobelco SK135SR excavator with purple buckets and GPS",
    width: 1320,
    height: 975,
    kind: "photo",
  },
  snapshot: [
    {
      label: "Company",
      value: "Barcon Earthworks",
    },
    {
      label: "Contact",
      value: "Fabian Barbaro",
    },
    {
      label: "Segment",
      value: "Plant hire",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 5 users and 3 machines",
    },
    {
      label: "Replaced",
      value: "No software system. Paper docket books",
    },
    {
      label: "Key features used",
      value: "Hour tracking, invoicing, payroll sync",
    },
    {
      label: "Key result",
      value: "Hours are tracked accurately, invoicing is faster, and payroll syncs straight through",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "Barcon Earthworks is a plant hire business, with Fabian Barbaro as the contact. In CivDocs the team has 3 machines, and the fleet includes tippers and excavators.",
      images: [
        {
          src: "/images/case-studies/barcon-earthworks/barcon-earthworks-photo-1-mercedes-tipper-excavator.jpg",
          alt: "White Mercedes-Benz tipper truck with an excavator on site",
          width: 1320,
          height: 1848,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, Barcon Earthworks wasn't using any system, just a paper docket book. The main thing was invoicing and accurately tracking hours.",
    },
    {
      id: "how-barcon-earthworks-uses-civdocs",
      h2: "How Barcon Earthworks uses CivDocs",
      body: "**Accurate hour tracking.** Operators log their hours in the [logbook](/features/logbook) after their prestart, and the supervisor signs off on the phone, or by SMS or email if he's off site. The hours are recorded as they're worked, so there's no adding them up from paper docket books later.\n\n**Faster invoicing.** Everything logged on a job can be pulled into [invoicing](/features/invoicing) by date range. Add line item brings through the machines, hours, travel, attachments and the rest from the logbook, and once something is invoiced it's marked as invoiced, so the job shows what's still left to bill. See [no double billing](/features/invoicing/no-double-billing).\n\n**Payroll syncing straight through.** Once the supervisor signs off, hours go through to Xero, MYOB or QuickBooks [payroll](/features/payroll) and land as a draft timesheet for the office to check, so payroll hours don't have to be entered again.",
      images: [
        {
          src: "/images/case-studies/barcon-earthworks/barcon-earthworks-photo-2-dual-cat-excavators-trenching.jpg",
          alt: "Two CAT excavators working in a deep civil trench",
          width: 1320,
          height: 1695,
          kind: "photo",
        },
        caseStudyScreenshots.invoicing,
        caseStudyScreenshots.payroll,
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "Barcon Earthworks has moved off paper docket books. Hours are tracked accurately, invoicing is faster, and payroll syncs straight through.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did Barcon Earthworks use before CivDocs?",
      answer: "Barcon Earthworks wasn't using any system before CivDocs, just a paper docket book. The main headaches were invoicing and accurately tracking hours.",
    },
    {
      question: "How does CivDocs make invoicing faster?",
      answer: "Everything logged on a job can be pulled into invoicing by date range, and Add line item brings through the machines, hours, travel and attachments from the logbook. Invoiced items are marked as invoiced, so the job shows what's still left to bill.",
    },
    {
      question: "How does payroll sync from CivDocs?",
      answer: "Once the supervisor signs off, hours go through to Xero, MYOB or QuickBooks payroll and land as a draft timesheet for the office to check.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/lawlex",
      title: "Lawlex: payroll with Employment Hero and QuickBooks invoicing",
    },
    {
      href: "/case-studies/campbell-earthmoving",
      title: "Campbell Earthmoving: admin down to 2 hours a week",
    },
    {
      href: "/case-studies/dirt-tech-nt",
      title: "Dirt Tech NT: machine and labour hours on digital day dockets",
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
      href: "/features/invoicing",
      title: "Invoicing",
    },
    {
      href: "/features/invoicing/no-double-billing",
      title: "No double billing",
    },
    {
      href: "/features/payroll",
      title: "Payroll",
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
        "@id": "https://www.civdocs.com.au/case-studies/barcon-earthworks#article",
        headline: "Barcon Earthworks case study: accurate hours, faster invoicing and payroll that syncs straight through",
        description: "How Fabian at Barcon Earthworks moved off paper docket books to CivDocs for accurate hour tracking, faster invoicing and payroll syncing straight through.",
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
          name: "Barcon Earthworks",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/barcon-earthworks",
        image: "https://www.civdocs.com.au/images/case-studies/barcon-earthworks/barcon-earthworks-photo-3-kobelco-sk135sr-excavator-gps.jpg",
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
            name: "Barcon Earthworks",
            item: "https://www.civdocs.com.au/case-studies/barcon-earthworks",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did Barcon Earthworks use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Barcon Earthworks wasn't using any system before CivDocs, just a paper docket book. The main headaches were invoicing and accurately tracking hours.",
            },
          },
          {
            "@type": "Question",
            name: "How does CivDocs make invoicing faster?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Everything logged on a job can be pulled into invoicing by date range, and Add line item brings through the machines, hours, travel and attachments from the logbook. Invoiced items are marked as invoiced, so the job shows what's still left to bill.",
            },
          },
          {
            "@type": "Question",
            name: "How does payroll sync from CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Once the supervisor signs off, hours go through to Xero, MYOB or QuickBooks payroll and land as a draft timesheet for the office to check.",
            },
          },
        ],
      },
    ],
  },
};
