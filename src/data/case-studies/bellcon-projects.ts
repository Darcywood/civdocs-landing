import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const bellconProjects: CaseStudyData = {
  slug: "bellcon-projects",
  route: "/case-studies/bellcon-projects",
  title: "Bellcon Projects Case Study: Timesheets, Prestarts and Scheduling | CivDocs",
  description: "How Rhys at Bellcon Projects moved from crew hours sent by text message to CivDocs timesheets, prestarts and job scheduling, with a proper record of where people were and when.",
  h1: "Bellcon Projects case study: from hours sent by text message to timesheets, prestarts and scheduling",
  heroSummary: "Bellcon Projects is a Brisbane civil contractor. Before CivDocs, everyone was SMSing their hours to the boss, with no real record of the work, and the biggest headache was having no proper record of where people were and when. Since April 2026, Bellcon has used CivDocs timesheets for clean, accurate records of where crew members were and when, prestarts for daily machine checks, and job scheduling to organise crews across jobs.",
  breadcrumbName: "Bellcon Projects",
  since: "April 2026",
  snapshot: [
    {
      label: "Company",
      value: "Bellcon Projects",
    },
    {
      label: "Location",
      value: "Brisbane, Queensland",
    },
    {
      label: "Contact",
      value: "Rhys Harrison",
    },
    {
      label: "Segment",
      value: "Civil contractor",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 5 users, 3 machines and 3 projects since April 2026",
    },
    {
      label: "Using CivDocs since",
      value: "April 2026",
    },
    {
      label: "Replaced",
      value: "Hours sent to the boss by SMS",
    },
    {
      label: "Key features used",
      value: "Timesheets, prestarts, job scheduling",
    },
    {
      label: "Key result",
      value: "Clean, accurate records of where crew members were and when, daily machine checks, and crews organised across jobs",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "Bellcon Projects is a civil contractor based in Brisbane, with Rhys Harrison as the CivDocs admin. In CivDocs the team runs 3 machines, a Volvo ECR355, a Volvo ECR235 and a Yanmar 55, across 3 projects.",
      images: [
        {
          src: "/images/pages/wave2-timesheets.webp",
          alt: "CivDocs timesheets screen",
          caption: "CivDocs screen: timesheets.",
          kind: "screenshot",
          width: 1440,
          height: 804,
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, everyone at Bellcon Projects was SMSing their hours to the boss, with no real record of the work. The biggest headache was having no proper record of where people were and when, because the hours only lived in text messages.",
    },
    {
      id: "how-bellcon-projects-uses-civdocs",
      h2: "How Bellcon Projects uses CivDocs",
      body: "**Timesheets.** In civil contractor view, the crew logs hours in [timesheets](/civil-contractors/timesheets) under My Shifts. They select the project, enter the hours for the day, add any allowances and pick the project scope they worked on, and one day can be split across more than one project or scope. The week is submitted for approval to an admin or supervisor, who checks the PDF and signs off, or rejects it with notes. For Bellcon, that gives clean, accurate records of where crew members were and when.\n\n**Prestarts.** Crews do their daily machine checks with [prestarts](/features/prestarts): pick the machine and job, enter machine hours, work through the checklist and sign off. A fault notifies the mechanic straight away.\n\n**Job scheduling.** [Scheduling](/features/scheduling) is a drag-and-drop board showing every job, project and person by month, week or day. People and machines are dropped onto jobs, and it warns about leave and double-bookings. When the schedule is released, the crew get an SMS with the site, a map pin and the supervisor's number. Bellcon uses it to organise crews across jobs.",
      images: [
        caseStudyScreenshots.prestarts,
        {
          src: "/images/pages/wave2-scheduling.webp",
          alt: "CivDocs scheduling board showing jobs, people and machines",
          caption: "CivDocs screen: scheduling board.",
          kind: "screenshot",
          width: 1440,
          height: 804,
        },
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "Since April 2026, Bellcon Projects has moved off hours sent by text message. Timesheets give a clean, accurate record of where crew members were and when, prestarts cover daily machine checks, and job scheduling organises crews across jobs.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did Bellcon Projects use before CivDocs?",
      answer: "Before CivDocs, everyone at Bellcon Projects was SMSing their hours to the boss, with no real record of the work.",
    },
    {
      question: "How do CivDocs timesheets record where crew were and when?",
      answer: "Crew select the project, enter the hours for the day and pick the project scope they worked on. The week is submitted to an admin or supervisor, who checks the PDF and signs off. Bellcon Projects uses timesheets for clean, accurate records of where crew members were and when.",
    },
    {
      question: "How does CivDocs scheduling organise crews?",
      answer: "Scheduling is a drag-and-drop board showing every job, project and person. People and machines are dropped onto jobs, it warns about leave and double-bookings, and when the schedule is released the crew get an SMS with the site, a map pin and the supervisor's number.",
    },
    {
      question: "How long has Bellcon Projects used CivDocs?",
      answer: "Bellcon Projects has used CivDocs since April 2026.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/ml-excavations",
      title: "ML Excavations & ML Civil Group: logbook overview and Xero sync",
    },
    {
      href: "/case-studies/bg-piling-co",
      title: "BG Piling Co: set up right from day one",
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
      href: "/civil-contractors/timesheets",
      title: "Civil contractor timesheets",
    },
    {
      href: "/features/timesheets-and-leave",
      title: "Timesheets and leave",
    },
    {
      href: "/features/prestarts",
      title: "Prestarts",
    },
    {
      href: "/features/scheduling",
      title: "Scheduling",
    },
    {
      href: "/features/scheduling/sms-dispatch",
      title: "SMS dispatch",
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
        "@id": "https://www.civdocs.com.au/case-studies/bellcon-projects#article",
        headline: "Bellcon Projects case study: from hours sent by text message to timesheets, prestarts and scheduling",
        description: "How Rhys at Bellcon Projects moved from crew hours sent by text message to CivDocs timesheets, prestarts and job scheduling, with a proper record of where people were and when.",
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
          name: "Bellcon Projects",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/bellcon-projects",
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
            name: "Bellcon Projects",
            item: "https://www.civdocs.com.au/case-studies/bellcon-projects",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did Bellcon Projects use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Before CivDocs, everyone at Bellcon Projects was SMSing their hours to the boss, with no real record of the work.",
            },
          },
          {
            "@type": "Question",
            name: "How do CivDocs timesheets record where crew were and when?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Crew select the project, enter the hours for the day and pick the project scope they worked on. The week is submitted to an admin or supervisor, who checks the PDF and signs off. Bellcon Projects uses timesheets for clean, accurate records of where crew members were and when.",
            },
          },
          {
            "@type": "Question",
            name: "How does CivDocs scheduling organise crews?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Scheduling is a drag-and-drop board showing every job, project and person. People and machines are dropped onto jobs, it warns about leave and double-bookings, and when the schedule is released the crew get an SMS with the site, a map pin and the supervisor's number.",
            },
          },
          {
            "@type": "Question",
            name: "How long has Bellcon Projects used CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Bellcon Projects has used CivDocs since April 2026.",
            },
          },
        ],
      },
    ],
  },
};
