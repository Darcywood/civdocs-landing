import type { CaseStudyData } from '@/data/case-studies/types';

export const mlExcavations: CaseStudyData = {
  slug: "ml-excavations",
  route: "/case-studies/ml-excavations",
  title: "ML Excavations & ML Civil Group Case Study: Logbook Overview and Xero | CivDocs",
  description: "How ML Excavations and ML Civil Group in Lysterfield, Victoria, moved off paper dockets to CivDocs, with logbook overview, Xero sync, internal job cost tracking and scheduling.",
  h1: "ML Excavations and ML Civil Group case study: off paper dockets, with the fleet and payroll in one place",
  heroSummary: "ML Excavations is a family-run excavation and civil business in Lysterfield, south-east Melbourne, and ML Civil Group runs alongside it under the same CivDocs admin, Karsten Rodenberg. Before CivDocs they used paper dockets, and the biggest headaches were payroll and not tracking everything in the right spot. Since May 2026 both businesses have run on CivDocs, with roughly 40 users across the two. The logbook overview makes it easy to keep track of the fleet, everything syncs through to Xero, and the civil contractor side handles cost tracking, dockets, bills, forms and progress claims on their internal jobs.",
  breadcrumbName: "ML Excavations & ML Civil Group",
  customerWebsite: "https://www.mlexc.com.au/",
  ogImage: "/images/case-studies/ml-excavations/ml-photo-1-branded-truck-fleet-lineup.jpg",
  heroImage: {
    src: "/images/case-studies/ml-excavations/ml-photo-1-branded-truck-fleet-lineup.jpg",
    alt: "Line-up of white ML Excavations trucks on a dirt site, with ML Excavations branding on the tipper at the right",
    width: 1854,
    height: 1080,
    kind: "photo",
  },
  since: "May 2026",
  snapshot: [
    {
      label: "Company",
      value: "ML Excavations and ML Civil Group (two CivDocs organisations under the same admin)",
    },
    {
      label: "Location",
      value: "Lysterfield, Victoria (south-east Melbourne)",
    },
    {
      label: "Contact",
      value: "Karsten Rodenberg",
    },
    {
      label: "Segment",
      value: "Plant hire, excavation and civil work, including sports field construction and retaining walls. Also uses the civil contractor side for internal jobs",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 40 users across both organisations: 33 machines in ML Excavations and 32 in ML Civil Group, since May 2026",
    },
    {
      label: "Using CivDocs since",
      value: "May 2026",
    },
    {
      label: "Replaced",
      value: "Paper dockets",
    },
    {
      label: "Key features used",
      value: "Logbook overview, Xero sync, civil contractor projects for internal jobs, cost tracking, dockets, bills, forms, progress claims, scheduling",
    },
    {
      label: "Key result",
      value: "Payroll and fleet tracking are in one place, the logbook overview makes day-to-day tracking easy, and everything syncs through to Xero",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "ML Excavations is a family-run business based in Lysterfield, Victoria. It handles excavation, sports field construction, retaining walls and civil work, including slab digs, site cuts, basements and drainage.\n\nML Civil Group is run alongside it, and both CivDocs organisations sit under the same admin, Karsten Rodenberg. In CivDocs, ML Excavations has 33 machines and ML Civil Group has 32, including articulated dump trucks, Dynapac rollers, large excavators and a 5t CAT.",
      images: [
        {
          src: "/images/case-studies/ml-excavations/ml-photo-2-isuzu-water-truck-spraying-hockey-field.jpg",
          alt: "ML Excavations branded Isuzu water truck spraying a hockey field surface, with a grader in the background",
          width: 1620,
          height: 1080,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, ML Excavations and ML Civil Group used paper dockets. The biggest headaches were payroll and not tracking everything in the right spot.",
    },
    {
      id: "how-ml-excavations-and-ml-civil-group-use-civdocs",
      h2: "How ML Excavations and ML Civil Group use CivDocs",
      body: "**Logbook overview.** The [logbook overview](/features/logbook/admin-logbook-overview) lets admins open any employee's logbook and see exactly what they've been doing, and make changes, prestarts and day dockets from there. If an employee puts in the wrong hours, the admin fixes them and sends the supervisor sign-off link back to be signed again. A one-tap week or day overview PDF shows where each person was, their hours, machines and attachments. It's now so easy for them.\n\n**Everything syncs through to Xero.** Once the supervisor signs off, hours go through to [Xero payroll](/integrations/xero/payroll) as a draft timesheet for the office to check, so payroll hours don't have to be typed in again. Invoices built in [invoicing](/features/invoicing) from what's logged on a job sync to [Xero](/integrations/xero/invoicing) as a draft, with the day dockets attached.\n\n**The civil contractor side for internal jobs.** For all their internal jobs, ML uses the civil contractor side of CivDocs. They track costs, dockets, bills and forms on those jobs, and use progress claims. On a civil project, the project page shows what's been spent against the budget, with labour hours, plant hours and materials used. Bills can be uploaded or forwarded to the company's CivDocs bills email address, matched against the dockets stored on the job, and sent through to Xero, MYOB or QuickBooks once approved. See [job cost tracking](/civil-contractors/job-cost-tracking).\n\n**Scheduling.** [Scheduling](/features/scheduling) is a drag-and-drop board showing every job, project and person by month, week or day. People, machines, trucks and subbies are dropped onto jobs, and it warns about leave and double-bookings. When the schedule is released, the crew get an SMS with the site, a map pin and the supervisor's number.",
      images: [
        {
          src: "/images/case-studies/ml-excavations/ml-photo-3-branded-water-truck-on-site.jpg",
          alt: "Rear view of an orange and silver ML Excavations water truck on a sandy site",
          width: 1257,
          height: 1080,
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
        {
          src: "/images/case-studies/ml-excavations/ml-photo-4-posi-track-and-grader-hockey-field.jpg",
          alt: "Cat posi track and grader working the gravel base of a hockey field",
          width: 1024,
          height: 769,
          kind: "photo",
        },
        {
          src: "/images/case-studies/ml-excavations/ml-photo-5-cat-dozer-on-site.jpg",
          alt: "Yellow Cat dozer on a gravel site",
          width: 810,
          height: 1080,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "Since May 2026, ML Excavations and ML Civil Group have moved off paper dockets. Payroll and the records for each job are tracked in CivDocs, the logbook overview makes it easy to see what the crews have been doing, and everything syncs through to Xero. Internal jobs are run on the civil contractor side, with cost tracking, dockets, bills, forms and progress claims.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did ML Excavations and ML Civil Group use before CivDocs?",
      answer: "They used paper dockets. The biggest headaches were payroll and not tracking everything in the right spot.",
    },
    {
      question: "What is the CivDocs logbook overview?",
      answer: "The logbook overview is for admins. They can open any employee's logbook, see exactly what they've been doing, and make changes, prestarts and day dockets. A one-tap week or day overview PDF shows where each person was, their hours, machines and attachments.",
    },
    {
      question: "Does CivDocs sync with Xero for ML Excavations?",
      answer: "Yes. Everything syncs through to Xero. Signed-off hours go to Xero payroll as a draft timesheet, and invoices sync to Xero as a draft.",
    },
    {
      question: "What does ML use the civil contractor side of CivDocs for?",
      answer: "ML uses the civil contractor side for all their internal jobs, to do cost tracking, track dockets, bills and forms, and use progress claims.",
    },
    {
      question: "How long have ML Excavations and ML Civil Group used CivDocs?",
      answer: "ML Excavations and ML Civil Group have used CivDocs since May 2026.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/hlm-earthworks",
      title: "HLM Earthworks: end-of-month invoicing synced to Xero",
    },
    {
      href: "/case-studies/bellcon-projects",
      title: "Bellcon Projects: timesheets and scheduling instead of hours by text",
    },
    {
      href: "/case-studies/mango-earthmoving",
      title: "Mango Earthmoving: internal jobs, truck loads and float shifts",
    },
    {
      href: "/case-studies",
      title: "All case studies",
    },
  ],
  relatedFeatures: [
    {
      href: "/features/logbook/admin-logbook-overview",
      title: "Logbook overview",
    },
    {
      href: "/integrations/xero",
      title: "Xero integration",
    },
    {
      href: "/integrations/xero/payroll",
      title: "Xero payroll",
    },
    {
      href: "/integrations/xero/invoicing",
      title: "Xero invoicing",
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
      href: "/features/scheduling",
      title: "Scheduling",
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
      href: "/civil-contractors",
      title: "Civil contractor software",
    },
  ],
  jsonLd: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": "https://www.civdocs.com.au/case-studies/ml-excavations#article",
        headline: "ML Excavations and ML Civil Group case study: off paper dockets, with the fleet and payroll in one place",
        description: "How ML Excavations and ML Civil Group in Lysterfield, Victoria, moved off paper dockets to CivDocs, with logbook overview, Xero sync, internal job cost tracking and scheduling.",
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
          name: "ML Excavations & ML Civil Group",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/ml-excavations",
        image: "https://www.civdocs.com.au/images/case-studies/ml-excavations/ml-photo-1-branded-truck-fleet-lineup.jpg",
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
            name: "ML Excavations & ML Civil Group",
            item: "https://www.civdocs.com.au/case-studies/ml-excavations",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did ML Excavations and ML Civil Group use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "They used paper dockets. The biggest headaches were payroll and not tracking everything in the right spot.",
            },
          },
          {
            "@type": "Question",
            name: "What is the CivDocs logbook overview?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The logbook overview is for admins. They can open any employee's logbook, see exactly what they've been doing, and make changes, prestarts and day dockets. A one-tap week or day overview PDF shows where each person was, their hours, machines and attachments.",
            },
          },
          {
            "@type": "Question",
            name: "Does CivDocs sync with Xero for ML Excavations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Everything syncs through to Xero. Signed-off hours go to Xero payroll as a draft timesheet, and invoices sync to Xero as a draft.",
            },
          },
          {
            "@type": "Question",
            name: "What does ML use the civil contractor side of CivDocs for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "ML uses the civil contractor side for all their internal jobs, to do cost tracking, track dockets, bills and forms, and use progress claims.",
            },
          },
          {
            "@type": "Question",
            name: "How long have ML Excavations and ML Civil Group used CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "ML Excavations and ML Civil Group have used CivDocs since May 2026.",
            },
          },
        ],
      },
    ],
  },
};
