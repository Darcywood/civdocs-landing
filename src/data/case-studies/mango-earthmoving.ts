import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const mangoEarthmoving: CaseStudyData = {
  slug: "mango-earthmoving",
  route: "/case-studies/mango-earthmoving",
  title: "Mango Earthmoving Case Study: Civil Jobs, Truck Loads and Float Shifts | CivDocs",
  description: "How Liam at Mango Earthmoving moved off Varicon to CivDocs for internal civil jobs, invoicing straight off projects, truck loads, float shifts and payroll hours.",
  h1: "Mango Earthmoving case study: internal civil jobs, truck loads and float shifts in one system the crew can use",
  heroSummary: "Mango Earthmoving is a civil contractor in Brisbane. Before CivDocs they used Varicon, which wasn't suiting their needs, and the biggest headache was that the other software wasn't easy enough for the boys to use on site. Since April 2026, Mango has used CivDocs for internal civil contractor jobs and cost tracking, invoicing straight off those projects, tracking truck loads and float shifts, and payroll hours.",
  breadcrumbName: "Mango Earthmoving",
  since: "April 2026",
  snapshot: [
    {
      label: "Company",
      value: "Mango Earthmoving Pty Ltd",
    },
    {
      label: "Location",
      value: "Brisbane, Queensland",
    },
    {
      label: "Contact",
      value: "Liam Rogers",
    },
    {
      label: "Segment",
      value: "Civil contractor",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 10 users, 13 machines and 10 projects since April 2026",
    },
    {
      label: "Using CivDocs since",
      value: "April 2026",
    },
    {
      label: "Replaced",
      value: "Varicon",
    },
    {
      label: "Key features used",
      value: "Internal civil contractor jobs, cost tracking, invoicing from projects, truck tracking, float shifts, payroll hours",
    },
    {
      label: "Key result",
      value: "A system the boys can use on site, with internal jobs costed and invoiced straight off the project, and truck loads, float shifts and payroll hours tracked",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "Mango Earthmoving is a civil contractor based in Brisbane, with Liam Rogers as the contact. In CivDocs the team has 13 machines and labour roles set up, including excavators, a posi grader and a 4t roller, across 10 projects.",
      images: [
        caseStudyScreenshots.dashboard,
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, Mango Earthmoving used Varicon, which wasn't suiting their needs. The biggest headache was that the other software wasn't easy enough for the boys to use on site.",
    },
    {
      id: "how-mango-earthmoving-uses-civdocs",
      h2: "How Mango Earthmoving uses CivDocs",
      body: "**Internal civil contractor jobs and cost tracking.** Mango runs its internal jobs on the civil contractor side and uses [job cost tracking](/civil-contractors/job-cost-tracking). A prestart locks the machine's rate to the job, so the day's hours are costed to the right project. On civil projects, the crew picks the project scope they worked on, so their hours go against that scope, and a day can be split across scopes. The project page shows what's been spent against the budget, with labour hours, plant hours and materials.\n\n**Invoicing straight off those projects.** Mango invoices straight off those projects. With invoicing turned on in the project settings, Create invoice in Projects shows all the machine and plant hours, materials and charges ready to invoice. Pick the date range, select all, and the invoice syncs to Xero, MYOB or QuickBooks as a draft. See [invoicing civil projects](/features/invoicing/civil-projects).\n\n**Tracking truck loads.** In [truck tracking](/features/truck-tracking), trucks are added by number plate with the materials they're carting, and the driver taps Add load for every load, with tonnes or cubic metres, a time stamp and an optional docket photo. On civil projects, each load is costed to the project scope and comes off the quantity still to come in. See [loads to project quantities](/features/truck-tracking/loads-to-project-quantities).\n\n**Tracking float shifts.** Float shifts are added from the attachments section of the logbook, or from Add float shift on the dashboard. When a machine moves between jobs, CivDocs can flag it to the operator when they log their hours and ask if they want to add a float. The float goes on that day's docket, creates its own receipt and lands on the job ready to invoice. See [float fees](/features/plant-and-equipment/float-fees).\n\n**Payroll hours.** In civil contractor view, the crew logs hours in [timesheets](/civil-contractors/timesheets) and submits the week for approval. Once a supervisor or admin signs off, the hours go through to Xero, MYOB or QuickBooks as a draft timesheet. See [payroll](/features/payroll).",
      images: [
        caseStudyScreenshots.truckTracking,
        caseStudyScreenshots.floatFees,
        caseStudyScreenshots.invoicing,
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "Since April 2026, Mango Earthmoving has used CivDocs instead of Varicon, with a system the boys can use on site. Internal civil jobs are cost tracked and invoiced straight off the project, and truck loads, float shifts and payroll hours are tracked in the same place.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did Mango Earthmoving use before CivDocs?",
      answer: "Mango Earthmoving used Varicon before CivDocs, which wasn't suiting their needs. The biggest headache was that the other software wasn't easy enough for the boys to use on site.",
    },
    {
      question: "Can CivDocs invoice straight off a civil contractor project?",
      answer: "Yes. With invoicing turned on in the project settings, Create invoice in Projects shows the machine and plant hours, materials and charges ready to invoice. Pick a date range, select all, and the invoice syncs to Xero, MYOB or QuickBooks as a draft.",
    },
    {
      question: "How does CivDocs track truck loads and float shifts?",
      answer: "In truck tracking, each load is logged against a truck by number plate with tonnes or cubic metres and a time stamp, and on civil projects it is costed to the project scope. Float shifts can be added from the logbook or the dashboard, and they go on the day's docket and onto the job ready to invoice.",
    },
    {
      question: "How long has Mango Earthmoving used CivDocs?",
      answer: "Mango Earthmoving has used CivDocs since April 2026.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/jovex-group",
      title: "Jovex Group: truck load tracking and invoicing",
    },
    {
      href: "/case-studies/rmf-concreting-earthworks",
      title: "RMF Concreting & Earthworks: job cost tracking",
    },
    {
      href: "/case-studies/bellcon-projects",
      title: "Bellcon Projects: timesheets and scheduling instead of hours by text",
    },
    {
      href: "/case-studies",
      title: "All case studies",
    },
  ],
  relatedFeatures: [
    {
      href: "/civil-contractors/job-cost-tracking",
      title: "Job cost tracking",
    },
    {
      href: "/features/invoicing/civil-projects",
      title: "Invoicing civil projects",
    },
    {
      href: "/features/truck-tracking",
      title: "Truck tracking",
    },
    {
      href: "/features/truck-tracking/loads-to-project-quantities",
      title: "Loads to project quantities",
    },
    {
      href: "/features/plant-and-equipment/float-fees",
      title: "Float fees",
    },
    {
      href: "/civil-contractors/timesheets",
      title: "Civil contractor timesheets",
    },
    {
      href: "/features/payroll",
      title: "Payroll",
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
        "@id": "https://www.civdocs.com.au/case-studies/mango-earthmoving#article",
        headline: "Mango Earthmoving case study: internal civil jobs, truck loads and float shifts in one system the crew can use",
        description: "How Liam at Mango Earthmoving moved off Varicon to CivDocs for internal civil jobs, invoicing straight off projects, truck loads, float shifts and payroll hours.",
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
          name: "Mango Earthmoving",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/mango-earthmoving",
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
            name: "Mango Earthmoving",
            item: "https://www.civdocs.com.au/case-studies/mango-earthmoving",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did Mango Earthmoving use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mango Earthmoving used Varicon before CivDocs, which wasn't suiting their needs. The biggest headache was that the other software wasn't easy enough for the boys to use on site.",
            },
          },
          {
            "@type": "Question",
            name: "Can CivDocs invoice straight off a civil contractor project?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. With invoicing turned on in the project settings, Create invoice in Projects shows the machine and plant hours, materials and charges ready to invoice. Pick a date range, select all, and the invoice syncs to Xero, MYOB or QuickBooks as a draft.",
            },
          },
          {
            "@type": "Question",
            name: "How does CivDocs track truck loads and float shifts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In truck tracking, each load is logged against a truck by number plate with tonnes or cubic metres and a time stamp, and on civil projects it is costed to the project scope. Float shifts can be added from the logbook or the dashboard, and they go on the day's docket and onto the job ready to invoice.",
            },
          },
          {
            "@type": "Question",
            name: "How long has Mango Earthmoving used CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mango Earthmoving has used CivDocs since April 2026.",
            },
          },
        ],
      },
    ],
  },
};
