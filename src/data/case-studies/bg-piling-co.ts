import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const bgPilingCo: CaseStudyData = {
  slug: "bg-piling-co",
  route: "/case-studies/bg-piling-co",
  title: "BG Piling Co Case Study: Prestarts, Timesheets, Cost Tracking and Progress Claims | CivDocs",
  description: "How Cameron at BG Piling Co, a new piling company, set up with CivDocs from day one using prestarts, timesheets, cost tracking and progress claims in one platform.",
  h1: "BG Piling Co case study: a new piling company set up right from day one",
  heroSummary: "BG Piling Co is a new civil piling company, with Cameron Wilson as the contact. They had nothing before CivDocs and wanted to get set up right from the start. The biggest headache was having no real software that suited their needs. With CivDocs, BG Piling runs prestarts, timesheets, cost tracking and progress claims in one platform.",
  breadcrumbName: "BG Piling Co",
  ogImage: "/images/case-studies/bg-piling-co/bg-piling-photo-1-cab-pov-auger-drilling-site.jpg",
  heroImage: {
    src: "/images/case-studies/bg-piling-co/bg-piling-photo-1-cab-pov-auger-drilling-site.jpg",
    alt: "View from the cab of an excavator with an auger drilling on a piling site",
    width: 1320,
    height: 1727,
    kind: "photo",
  },
  snapshot: [
    {
      label: "Company",
      value: "BG Piling Co Pty Ltd",
    },
    {
      label: "Contact",
      value: "Cameron Wilson",
    },
    {
      label: "Segment",
      value: "Civil contractor: piling",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 5 users, 7 machines and 2 projects",
    },
    {
      label: "Replaced",
      value: "Nothing. A new company that wanted to get set up right",
    },
    {
      label: "Key features used",
      value: "Prestarts, timesheets, cost tracking, progress claims",
    },
    {
      label: "Key result",
      value: "Set up right from the start, with prestarts, timesheets, cost tracking and progress claims in one platform",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "BG Piling Co is a new civil piling company. In CivDocs the team has 7 machines across 2 projects.",
      images: [
        {
          src: "/images/case-studies/bg-piling-co/bg-piling-photo-2-bored-pier-shaft.jpg",
          alt: "Bored pier shaft drilled into clay and rock",
          width: 1320,
          height: 1720,
          kind: "photo",
        },
      ],
    },
    {
      id: "before-civdocs",
      h2: "Before CivDocs",
      body: "BG Piling Co had nothing before CivDocs. As a new company, they wanted to get set up right from the start, and the biggest headache was having no real software that suited their civil piling needs.",
    },
    {
      id: "how-bg-piling-co-uses-civdocs",
      h2: "How BG Piling Co uses CivDocs",
      body: "**Prestarts.** Crews do their [prestarts](/features/prestarts) on the phone: pick the machine and job, enter machine hours, work through the checklist and sign off. A fault notifies the mechanic straight away.\n\n**Timesheets.** In civil contractor view, the crew logs hours in [timesheets](/civil-contractors/timesheets), selecting the project and the project scope they worked on. The week is submitted to an admin or supervisor, who checks it and signs off, and signed-off hours go through to payroll as a draft timesheet.\n\n**Cost tracking.** BG Piling uses [job cost tracking](/civil-contractors/job-cost-tracking). A prestart locks the machine's rate to the job, and on civil projects hours go against the scope the crew picks. The project page shows what's been spent against the budget, with labour hours, plant hours and materials.\n\n**Progress claims.** The dashboard shows work done but not yet claimed on each project, so a claim doesn't get missed. See [ready to claim and invoice](/features/dashboard/ready-to-claim-and-invoice). Progress on a scope can come off dockets and truck loads, or be added manually, which suits work that won't show up on a docket, such as counting pier holes done for the day.",
      images: [
        caseStudyScreenshots.prestarts,
        {
          src: "/images/pages/wave2-timesheets.webp",
          alt: "CivDocs timesheets screen",
          caption: "CivDocs screen: timesheets.",
          kind: "screenshot",
          width: 1440,
          height: 804,
        },
        caseStudyScreenshots.dashboard,
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "BG Piling Co is set up right from the start, with prestarts, timesheets, cost tracking and progress claims in one platform.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did BG Piling Co use before CivDocs?",
      answer: "Nothing. BG Piling Co is a new company that wanted to get set up right. The biggest headache was having no real software that suited their needs.",
    },
    {
      question: "What does BG Piling Co use CivDocs for?",
      answer: "BG Piling Co uses CivDocs for prestarts, timesheets, cost tracking and progress claims.",
    },
    {
      question: "How can progress be recorded for piling work in CivDocs?",
      answer: "Progress on a project scope can come off dockets and truck loads, or a supervisor or admin can add it manually from the dashboard by entering the quantity completed for the day, such as the number of pier holes done.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/bellcon-projects",
      title: "Bellcon Projects: timesheets and scheduling instead of hours by text",
    },
    {
      href: "/case-studies/rmf-concreting-earthworks",
      title: "RMF Concreting & Earthworks: job cost tracking",
    },
    {
      href: "/case-studies/fogarty-earthmoving",
      title: "Fogarty Earthmoving: progress claims and scope tracking on internal jobs",
    },
    {
      href: "/case-studies",
      title: "All case studies",
    },
  ],
  relatedFeatures: [
    {
      href: "/features/prestarts",
      title: "Prestarts",
    },
    {
      href: "/civil-contractors/timesheets",
      title: "Civil contractor timesheets",
    },
    {
      href: "/civil-contractors/job-cost-tracking",
      title: "Job cost tracking",
    },
    {
      href: "/features/dashboard/ready-to-claim-and-invoice",
      title: "Ready to claim and invoice",
    },
    {
      href: "/civil-contractors",
      title: "Civil contractor software",
    },
  ],
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.civdocs.com.au/case-studies/bg-piling-co#article",
        headline: "BG Piling Co case study: a new piling company set up right from day one",
        description: "How Cameron at BG Piling Co, a new piling company, set up with CivDocs from day one using prestarts, timesheets, cost tracking and progress claims in one platform.",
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
          name: "BG Piling Co",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/bg-piling-co",
        image: "https://www.civdocs.com.au/images/case-studies/bg-piling-co/bg-piling-photo-1-cab-pov-auger-drilling-site.jpg",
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
            name: "BG Piling Co",
            item: "https://www.civdocs.com.au/case-studies/bg-piling-co",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did BG Piling Co use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Nothing. BG Piling Co is a new company that wanted to get set up right. The biggest headache was having no real software that suited their needs.",
            },
          },
          {
            "@type": "Question",
            name: "What does BG Piling Co use CivDocs for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "BG Piling Co uses CivDocs for prestarts, timesheets, cost tracking and progress claims.",
            },
          },
          {
            "@type": "Question",
            name: "How can progress be recorded for piling work in CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Progress on a project scope can come off dockets and truck loads, or a supervisor or admin can add it manually from the dashboard by entering the quantity completed for the day, such as the number of pier holes done.",
            },
          },
        ],
      },
    ],
  },
};
