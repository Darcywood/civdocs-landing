import type { CaseStudyData } from '@/data/case-studies/types';

export const bghCivil: CaseStudyData = {
  slug: "bgh-civil",
  route: "/case-studies/bgh-civil",
  title: "BGH & Civil Case Study: Final Trim Graders, Client Forms and Prestarts on Docket Emails | CivDocs",
  description: "How Krystal Bubke at BGH & Civil moved off other software to CivDocs, with two CAT 140M graders, a New Client Account Form that can add the client to Xero, and prestarts on docket emails.",
  h1: "BGH & Civil case study: final trim grader hire, with a New Client Account Form and prestarts attached to docket emails",
  heroSummary: "BGH & Civil is a plant hire business wet hiring final trim graders, with Krystal Bubke as the contact. They run two CAT 140M graders. Before CivDocs they were using other software. With CivDocs, they have a New Client Account Form they can send to clients and get back signed, with an option to add the client to Xero, and the prestart can be attached to the docket email.",
  breadcrumbName: "BGH & Civil",
  customerWebsite: "https://finaltrimgradersforhire.com.au/",
  ogImage: "/images/case-studies/bgh-civil/bgh-civil-photo-1-cat-140m-grader-cab-sunset.jpg",
  heroImage: {
    src: "/images/case-studies/bgh-civil/bgh-civil-photo-1-cat-140m-grader-cab-sunset.jpg",
    alt: "CAT 140M grader cab against a cloudy sunset and trees",
    width: 640,
    height: 640,
    kind: "photo",
  },
  snapshot: [
    {
      label: "Company",
      value: "BGH & Civil Pty Ltd",
    },
    {
      label: "Contact",
      value: "Krystal Bubke",
    },
    {
      label: "Segment",
      value: "Plant hire: wet hire final trim graders",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 5 users, 2 machines and 1 project",
    },
    {
      label: "Replaced",
      value: "Other software",
    },
    {
      label: "Key features used",
      value: "Prestarts, timesheets, logbook, dockets, New Client Account Form, prestart attached to the docket email",
    },
    {
      label: "Key result",
      value: "A New Client Account Form clients can sign and send back, with an option to add the client to Xero, and prestarts attached to docket emails",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "BGH & Civil Pty Ltd is a plant hire business that specialises in wet hiring final trim graders. Krystal Bubke is the contact. They run two CAT 140M graders in CivDocs, and one of their projects is FH RAAF Base.",
      images: [
        {
          src: "/images/case-studies/bgh-civil/bgh-civil-photo-2-cat-140m-grader-cab-bg01.jpg",
          alt: "CAT 140M grader cab, with the machine marked BG01",
          width: 640,
          height: 640,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, BGH & Civil was using other software.",
    },
    {
      id: "how-bgh-civil-uses-civdocs",
      h2: "How BGH & Civil uses CivDocs",
      body: "**Prestarts, timesheets, logbook and dockets.** The crew use [prestarts](/features/prestarts), timesheets, the [logbook](/features/logbook) and dockets in CivDocs.\n\n**New Client Account Form.** After setup, a New Client Account Form was added so BGH can send it to clients and get it back signed. The form includes an Add to Xero option, so the client can be created in Xero as well as in CivDocs. See [client onboarding](/features/clients/client-onboarding).\n\n**Prestart attached to the docket email.** The prestart can be attached to the docket email, set under the client. That keeps the prestart with the docket the client receives. See [day dockets](/features/logbook/day-dockets).",
      images: [
        {
          src: "/images/pages/features-prestarts.webp",
          alt: "CivDocs prestart checklist on a phone",
          caption: "CivDocs screen: completed prestarts listed under Forms.",
          kind: "screenshot",
          width: 1440,
          height: 804,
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
      body: "BGH & Civil has moved off other software onto CivDocs. They can send clients a New Client Account Form to sign and return, with an option to add the client to Xero, and prestarts can go out attached to the docket email.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did BGH & Civil use before CivDocs?",
      answer: "Before CivDocs, BGH & Civil was using other software.",
    },
    {
      question: "What is the New Client Account Form in CivDocs?",
      answer: "It is a form BGH & Civil can send to clients and get back signed. It includes an Add to Xero option, so the client can be created in CivDocs and in Xero.",
    },
    {
      question: "Can a prestart be attached to the docket email?",
      answer: "Yes. For BGH & Civil, the prestart can be attached to the docket email. That option is set under the client.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/hrv-earthmoving",
      title: "HRV Earthmoving: final trim graders and dozers",
    },
    {
      href: "/case-studies/lawlex",
      title: "Lawlex: plant hire dockets and payroll",
    },
    {
      href: "/case-studies/maxx-civil",
      title: "Maxx Civil: owner-operator combo hire off paper",
    },
    {
      href: "/case-studies",
      title: "All case studies",
    },
  ],
  relatedFeatures: [
    {
      href: "/features/clients/client-onboarding",
      title: "Client onboarding",
    },
    {
      href: "/features/clients",
      title: "Clients",
    },
    {
      href: "/features/prestarts",
      title: "Prestarts",
    },
    {
      href: "/features/logbook/day-dockets",
      title: "Day dockets",
    },
    {
      href: "/features/logbook",
      title: "Logbook",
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
        "@id": "https://www.civdocs.com.au/case-studies/bgh-civil#article",
        headline: "BGH & Civil case study: final trim grader hire, with a New Client Account Form and prestarts attached to docket emails",
        description: "How Krystal Bubke at BGH & Civil moved off other software to CivDocs, with two CAT 140M graders, a New Client Account Form that can add the client to Xero, and prestarts on docket emails.",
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
          name: "BGH & Civil",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/bgh-civil",
        image: "https://www.civdocs.com.au/images/case-studies/bgh-civil/bgh-civil-photo-1-cat-140m-grader-cab-sunset.jpg",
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
            name: "BGH & Civil",
            item: "https://www.civdocs.com.au/case-studies/bgh-civil",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did BGH & Civil use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Before CivDocs, BGH & Civil was using other software.",
            },
          },
          {
            "@type": "Question",
            name: "What is the New Client Account Form in CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It is a form BGH & Civil can send to clients and get back signed. It includes an Add to Xero option, so the client can be created in CivDocs and in Xero.",
            },
          },
          {
            "@type": "Question",
            name: "Can a prestart be attached to the docket email?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. For BGH & Civil, the prestart can be attached to the docket email. That option is set under the client.",
            },
          },
        ],
      },
    ],
  },
};
