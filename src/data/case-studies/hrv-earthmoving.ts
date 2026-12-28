import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const hrvEarthmoving: CaseStudyData = {
  slug: "hrv-earthmoving",
  route: "/case-studies/hrv-earthmoving",
  title: "HRV Earthmoving Case Study: Around 30 Hours a Week Saved, No More Docket Runs | CivDocs",
  description: "How Rob at HRV Earthmoving stopped paying an employee to collect paper dockets, and now sets up a job in 20 seconds, with per-client rates, fuel tracking, QuickBooks and the logbook overview.",
  h1: "HRV Earthmoving case study: no more paying someone to collect paper dockets, and around 30 hours a week saved",
  heroSummary: "HRV Earthmoving is a plant hire business in Boisdale, Victoria, known for final trim graders and dozers. Before CivDocs they used paper, and they had to pay an employee to drive around picking dockets up from different sites. They also couldn't track fuel, and didn't know if employees were overstating their hours. With CivDocs, Rob's team sets a job up in 20 seconds and the operators select it on their phones, runs in plant hire view mode, sets different rates for different clients, and uses the logbook overview to see where employees were. Cutting out the docket runs and manual chasing saves around 30 hours a week.",
  breadcrumbName: "HRV Earthmoving",
  customerWebsite: "https://www.hrvearthmoving.com.au/",
  ogImage: "/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-1-cat-d6r-dozer-hrv-branded.jpg",
  heroImage: {
    src: "/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-1-cat-d6r-dozer-hrv-branded.jpg",
    alt: "HRV-branded CAT D6R XL dozer side-on beside a green paddock",
    width: 1600,
    height: 774,
    kind: "photo",
  },
  snapshot: [
    {
      label: "Company",
      value: "HRV Earthmoving",
    },
    {
      label: "Location",
      value: "Boisdale, Victoria",
    },
    {
      label: "Contact",
      value: "Rob",
    },
    {
      label: "Segment",
      value: "Plant hire: final trim graders and dozers, run in plant hire view mode",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 15 users and 17 machines",
    },
    {
      label: "Replaced",
      value: "Paper dockets, collected by an employee driving around to different sites",
    },
    {
      label: "Key features used",
      value: "Jobs, plant hire view mode, per-client rates, logbook, day dockets, logbook overview, fuel tracking, QuickBooks",
    },
    {
      label: "Key result",
      value: "Around 30 hours a week saved by cutting out paper docket runs and manual chasing, with fuel tracked and hours checked in the logbook overview",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "HRV Earthmoving is a plant hire business based in Boisdale, Victoria, run by Rob. They are known for final trim graders and dozers. The fleet in CivDocs has 17 machines, including CAT D6 dozers, a D6N LGP, CAT excavators, a water truck and a compact track loader with a box blade.",
      images: [
        {
          src: "/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-5-cat-grader-final-trim-midland-highway.jpg",
          alt: "HRV CAT grader doing final trim on the Midland Highway overtaking lanes, with a paver alongside",
          width: 750,
          height: 750,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, HRV Earthmoving used paper. They had to pay an employee to drive around picking dockets up from different places.\n\nThere were two other headaches. They couldn't track fuel across the fleet, and they didn't know if employees were overstating their hours.",
    },
    {
      id: "how-hrv-earthmoving-uses-civdocs",
      h2: "How HRV Earthmoving uses CivDocs",
      body: "**A new job set up in 20 seconds.** HRV can set a job up in 20 seconds, and the employees then select it. A [job](/features/jobs) holds the client, site location, supervisor contact and day docket recipients, and operators pick it when they log their hours.\n\n**Plant hire view mode.** HRV runs in plant hire view mode, which is built around hourly hire work, the logbook and day dockets.\n\n**Different rates for different clients.** HRV has different rates set for different clients. In CivDocs, rates are set per client rather than per job, and client rates override the standard machine rates, so any job linked to that client is charged at the right rate. See [per-client rates](/plant-hire/client-rates).\n\n**Logbook overview: seeing where employees were.** Rob's favourite feature is the [logbook overview](/features/logbook/admin-logbook-overview). Admins can open any employee's logbook and see exactly what they've been doing, and a one-tap week or day overview PDF shows where they were, their hours, machines and attachments. If an employee puts in the wrong hours, the admin fixes them and sends the supervisor sign-off link back to be signed again. That gives HRV a way to check the hours being logged.\n\n**Fuel tracking.** Each machine can have a fuel burn rate set, for example 10 litres an hour, which gives a rough fuel cost and drives fuel levies. Fuel is also counted in each machine's earnings and upkeep. See [machine profitability](/features/plant-and-equipment/machine-profitability).\n\n**QuickBooks.** HRV uses QuickBooks. Invoices built in [invoicing](/features/invoicing) sync to QuickBooks as a draft with the day dockets attached, and signed-off hours can go through to QuickBooks payroll. See [QuickBooks integration](/integrations/quickbooks).",
      images: [
        {
          src: "/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-2-cat-d6t-dozer-and-excavator.jpg",
          alt: "CAT D6T dozer with a CAT 323F excavator behind it on a farm site",
          width: 1600,
          height: 1200,
          kind: "photo",
        },
        caseStudyScreenshots.jobs,
        {
          src: "/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-3-cat-d6t-dozer-rock-cutting.jpg",
          alt: "CAT D6T dozer pushing rock beside a concrete wall",
          width: 1600,
          height: 806,
          kind: "photo",
        },
        {
          src: "/images/pages/wave2-clients.webp",
          alt: "CivDocs clients screen",
          caption: "CivDocs screen: clients.",
          kind: "screenshot",
          width: 1440,
          height: 804,
        },
        {
          src: "/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-4-kenworth-float-with-cat-dozer.jpg",
          alt: "Red Kenworth float carrying a CAT dozer, with oversize signs",
          width: 1440,
          height: 1436,
          kind: "photo",
        },
        {
          src: "/images/pages/features-logbook.webp",
          alt: "CivDocs logbook screen",
          caption: "CivDocs screen: logbook.",
          kind: "screenshot",
          width: 1440,
          height: 804,
        },
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "HRV Earthmoving no longer pays an employee to drive around collecting paper dockets. Jobs are set up in 20 seconds, each client is charged at their own rates, fuel is tracked, and the logbook overview shows where employees were so hours can be checked. Cutting out the docket runs and manual chasing saves around 30 hours a week.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did HRV Earthmoving use before CivDocs?",
      answer: "HRV Earthmoving used paper before CivDocs, and had to pay an employee to drive around picking dockets up from different sites. They also couldn't track fuel, and didn't know if employees were overstating their hours.",
    },
    {
      question: "How much time does CivDocs save HRV Earthmoving?",
      answer: "Cutting out the paper docket runs and manual chasing saves HRV Earthmoving around 30 hours a week.",
    },
    {
      question: "Can CivDocs set different rates for different clients?",
      answer: "Yes. Rates are set per client, and client rates override the standard machine rates, so any job linked to that client is charged at the right rate. HRV Earthmoving has different rates set for different clients.",
    },
    {
      question: "How does the logbook overview help check employee hours?",
      answer: "Admins can open any employee's logbook and see exactly what they've been doing. A one-tap week or day overview PDF shows where they were, their hours, machines and attachments, and wrong hours can be fixed and sent back for sign-off.",
    },
    {
      question: "Does CivDocs work with QuickBooks?",
      answer: "Yes. HRV Earthmoving uses QuickBooks. Invoices sync to QuickBooks as a draft with the day dockets attached, and signed-off hours can go through to QuickBooks payroll.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/freeman-group-mining-civil",
      title: "Freeman Group Mining & Civil: digital dockets and SMS sign-off",
    },
    {
      href: "/case-studies/elev8-earthworks",
      title: "Elev8 Earthworks: final trim grader hire off paper docket books",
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
      href: "/features/jobs",
      title: "Jobs",
    },
    {
      href: "/plant-hire/client-rates",
      title: "Per-client rates",
    },
    {
      href: "/features/clients",
      title: "Clients",
    },
    {
      href: "/features/logbook/admin-logbook-overview",
      title: "Logbook overview",
    },
    {
      href: "/features/logbook",
      title: "Logbook",
    },
    {
      href: "/features/logbook/day-dockets",
      title: "Day dockets",
    },
    {
      href: "/features/plant-and-equipment/machine-profitability",
      title: "Machine profitability",
    },
    {
      href: "/integrations/quickbooks",
      title: "QuickBooks integration",
    },
    {
      href: "/features/invoicing",
      title: "Invoicing",
    },
    {
      href: "/plant-hire",
      title: "Plant hire software",
    },
    {
      href: "/plant-hire/wet-hire-dockets",
      title: "Wet hire dockets",
    },
  ],
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.civdocs.com.au/case-studies/hrv-earthmoving#article",
        headline: "HRV Earthmoving case study: no more paying someone to collect paper dockets, and around 30 hours a week saved",
        description: "How Rob at HRV Earthmoving stopped paying an employee to collect paper dockets, and now sets up a job in 20 seconds, with per-client rates, fuel tracking, QuickBooks and the logbook overview.",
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
          name: "HRV Earthmoving",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/hrv-earthmoving",
        image: "https://www.civdocs.com.au/images/case-studies/hrv-earthmoving/hrv-earthmoving-photo-1-cat-d6r-dozer-hrv-branded.jpg",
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
            name: "HRV Earthmoving",
            item: "https://www.civdocs.com.au/case-studies/hrv-earthmoving",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did HRV Earthmoving use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "HRV Earthmoving used paper before CivDocs, and had to pay an employee to drive around picking dockets up from different sites. They also couldn't track fuel, and didn't know if employees were overstating their hours.",
            },
          },
          {
            "@type": "Question",
            name: "How much time does CivDocs save HRV Earthmoving?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cutting out the paper docket runs and manual chasing saves HRV Earthmoving around 30 hours a week.",
            },
          },
          {
            "@type": "Question",
            name: "Can CivDocs set different rates for different clients?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Rates are set per client, and client rates override the standard machine rates, so any job linked to that client is charged at the right rate. HRV Earthmoving has different rates set for different clients.",
            },
          },
          {
            "@type": "Question",
            name: "How does the logbook overview help check employee hours?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Admins can open any employee's logbook and see exactly what they've been doing. A one-tap week or day overview PDF shows where they were, their hours, machines and attachments, and wrong hours can be fixed and sent back for sign-off.",
            },
          },
          {
            "@type": "Question",
            name: "Does CivDocs work with QuickBooks?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. HRV Earthmoving uses QuickBooks. Invoices sync to QuickBooks as a draft with the day dockets attached, and signed-off hours can go through to QuickBooks payroll.",
            },
          },
        ],
      },
    ],
  },
};
