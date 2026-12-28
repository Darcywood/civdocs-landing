import type { CaseStudyData } from '@/data/case-studies/types';
import { caseStudyScreenshots } from '@/data/case-studies/screenshots';

export const freemanGroupMiningCivil: CaseStudyData = {
  slug: "freeman-group-mining-civil",
  route: "/case-studies/freeman-group-mining-civil",
  title: "Freeman Group Mining & Civil Case Study: Digital Dockets and SMS Sign-Off | CivDocs",
  description: "How Freeman Group Mining & Civil (FGMC) moved off paper dockets that took ages to write up, to fast digital day dockets, prestarts, logbooks, timesheets and SMS supervisor sign-off.",
  h1: "Freeman Group Mining & Civil case study: from paper dockets that took ages to write up to digital dockets signed off by SMS",
  heroSummary: "Freeman Group Mining & Civil (FGMC) does earthmoving, civil construction and wet plant hire throughout South East Queensland and Northern New South Wales. Before CivDocs they used paper dockets, and writing everything up was taking ages. With CivDocs, Luke's team runs fast digital day dockets, prestarts, logbooks and timesheets, and supervisors can sign off right from an SMS.",
  breadcrumbName: "Freeman Group Mining & Civil",
  customerWebsite: "https://www.fgmc.au/",
  ogImage: "/images/case-studies/freeman-group-mining-civil/fgmc-photo-1-branded-cat-excavator-fg12.jpg",
  heroImage: {
    src: "/images/case-studies/freeman-group-mining-civil/fgmc-photo-1-branded-cat-excavator-fg12.jpg",
    alt: "Rear of a yellow CAT excavator marked FG12 with the Freeman Group Mining and Civil logo on the counterweight",
    width: 1333,
    height: 2000,
    kind: "photo",
  },
  snapshot: [
    {
      label: "Company",
      value: "Freeman Group Mining & Civil (FGMC)",
    },
    {
      label: "Location",
      value: "South East Queensland and Northern New South Wales",
    },
    {
      label: "Contact",
      value: "Luke",
    },
    {
      label: "Segment",
      value: "Earthmoving, civil construction and wet plant hire",
    },
    {
      label: "CivDocs usage",
      value: "Roughly 10 users and 8 machines",
    },
    {
      label: "Replaced",
      value: "Paper dockets",
    },
    {
      label: "Key features used",
      value: "Digital day dockets, prestarts, logbooks, timesheets, SMS supervisor sign-off",
    },
    {
      label: "Key result",
      value: "Dockets that used to take ages to write up on paper are done digitally, and supervisors sign off by SMS",
    },
  ],
  sections: [
    {
      id: "the-business",
      h2: "The business",
      body: "Freeman Group Mining & Civil was established in 2023 and works throughout South East Queensland and Northern New South Wales, doing earthworks, civil construction and wet plant hire. In CivDocs the fleet includes machines numbered FG08 and FG12, and a Kobelco 25t.",
      images: [
        {
          src: "/images/case-studies/freeman-group-mining-civil/fgmc-photo-2-branded-ute-and-fg08-excavator.jpg",
          alt: "Silver ute with Freeman Group Mining and Civil door branding, with yellow FGMC excavator FG08 behind it on a sandy site",
          width: 1080,
          height: 1440,
          kind: "photo",
        },
      ],
    },
    {
      id: "the-challenge-before-civdocs",
      h2: "The challenge before CivDocs",
      body: "Before CivDocs, Freeman Group Mining & Civil used paper dockets. Writing everything up was taking ages.",
    },
    {
      id: "how-freeman-group-mining-civil-uses-civdocs",
      h2: "How Freeman Group Mining & Civil uses CivDocs",
      body: "**Fast digital day dockets.** In the [logbook](/features/logbook), the operator does their prestart, logs their hours and breaks, and writes down the work completed, which is what appears on the [day docket](/features/logbook/day-dockets). Any attachments, labour, travel or materials and charges go on next. After sign-off, Create day docket makes a PDF with the company's logo, showing the machine and its hours, labour and travel, attachments, and materials and charges. The docket is emailed automatically to the day docket recipients set on the job, so nobody has to write it up by hand.\n\n**SMS supervisor sign-off.** Once the prestart, hours, attachments and materials and charges are in, the operator can hand the phone to the supervisor to sign, or send it to the supervisor by SMS or email if he's off site. At FGMC, supervisors can sign off right from an SMS. See [supervisor sign-off](/features/logbook/supervisor-sign-off).\n\n**Prestarts, logbooks and timesheets.** Operators work through a [prestart](/features/prestarts) checklist on the phone, marking each item OK, N/A or Fault, and a fault notifies the mechanic straight away. Hours are logged in the logbook in plant hire view, or in [timesheets](/features/timesheets-and-leave) in civil contractor view. Once the supervisor signs off, hours can go through to Xero, MYOB or QuickBooks payroll as a draft timesheet.",
      images: [
        {
          src: "/images/case-studies/freeman-group-mining-civil/fgmc-photo-3-branded-fg08-excavator-overhead.jpg",
          alt: "Overhead view of yellow Freeman Group Mining and Civil excavator FG08 with buckets on the ground",
          width: 1080,
          height: 1440,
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
          src: "/images/case-studies/freeman-group-mining-civil/fgmc-photo-4-branded-fg08-excavator-and-crew.jpg",
          alt: "Yellow FGMC excavator FG08 beside water, with a crew member in an FGMC shirt in the foreground",
          width: 1080,
          height: 1440,
          kind: "photo",
        },
        caseStudyScreenshots.prestarts,
      ],
    },
    {
      id: "the-result",
      h2: "The result",
      body: "Freeman Group Mining & Civil has moved off paper dockets that were taking ages to write up. Day dockets, prestarts, logbooks and timesheets are done digitally in CivDocs, and supervisors sign off by SMS, even when they're not on site.",
    },
  ],
  quotes: [],
  faqs: [
    {
      question: "What did Freeman Group Mining & Civil use before CivDocs?",
      answer: "Freeman Group Mining & Civil used paper dockets before CivDocs, which were taking ages to write everything up.",
    },
    {
      question: "How does SMS supervisor sign-off work in CivDocs?",
      answer: "Once the operator has entered the prestart, hours, attachments and materials and charges, they can hand the phone to the supervisor to sign off, or send it to the supervisor by SMS or email if he's off site. At FGMC, supervisors sign off right from an SMS.",
    },
    {
      question: "How is a day docket created in CivDocs?",
      answer: "After the supervisor signs off, the operator clicks Create day docket. CivDocs makes a PDF branded with the company's logo, showing the machine and hours, labour and travel, attachments, and materials and charges, and emails it to the day docket recipients set on the job.",
    },
    {
      question: "What does Freeman Group Mining & Civil use CivDocs for?",
      answer: "FGMC uses CivDocs for fast digital day dockets, prestarts, logbooks and timesheets, with SMS supervisor sign-off.",
    },
  ],
  faqHeading: "Frequently asked questions",
  relatedCaseStudies: [
    {
      href: "/case-studies/jal-civil-earthworks",
      title: "JAL Civil Earthworks: prestarts and day dockets off paper",
    },
    {
      href: "/case-studies/hrv-earthmoving",
      title: "HRV Earthmoving: no more docket runs, around 30 hours a week saved",
    },
    {
      href: "/case-studies/elev8-earthworks",
      title: "Elev8 Earthworks: from paper docket books to Xero",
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
      href: "/features/logbook/day-dockets",
      title: "Day dockets",
    },
    {
      href: "/features/logbook/supervisor-sign-off",
      title: "Supervisor sign-off",
    },
    {
      href: "/features/prestarts",
      title: "Prestarts",
    },
    {
      href: "/features/timesheets-and-leave",
      title: "Timesheets and leave",
    },
    {
      href: "/plant-hire/wet-hire-dockets",
      title: "Wet hire dockets for plant hire",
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
        "@id": "https://www.civdocs.com.au/case-studies/freeman-group-mining-civil#article",
        headline: "Freeman Group Mining & Civil case study: from paper dockets that took ages to write up to digital dockets signed off by SMS",
        description: "How Freeman Group Mining & Civil (FGMC) moved off paper dockets that took ages to write up, to fast digital day dockets, prestarts, logbooks, timesheets and SMS supervisor sign-off.",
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
          name: "Freeman Group Mining & Civil",
        },
        mainEntityOfPage: "https://www.civdocs.com.au/case-studies/freeman-group-mining-civil",
        image: "https://www.civdocs.com.au/images/case-studies/freeman-group-mining-civil/fgmc-photo-1-branded-cat-excavator-fg12.jpg",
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
            name: "Freeman Group Mining & Civil",
            item: "https://www.civdocs.com.au/case-studies/freeman-group-mining-civil",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What did Freeman Group Mining & Civil use before CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Freeman Group Mining & Civil used paper dockets before CivDocs, which were taking ages to write everything up.",
            },
          },
          {
            "@type": "Question",
            name: "How does SMS supervisor sign-off work in CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Once the operator has entered the prestart, hours, attachments and materials and charges, they can hand the phone to the supervisor to sign off, or send it to the supervisor by SMS or email if he's off site. At FGMC, supervisors sign off right from an SMS.",
            },
          },
          {
            "@type": "Question",
            name: "How is a day docket created in CivDocs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "After the supervisor signs off, the operator clicks Create day docket. CivDocs makes a PDF branded with the company's logo, showing the machine and hours, labour and travel, attachments, and materials and charges, and emails it to the day docket recipients set on the job.",
            },
          },
          {
            "@type": "Question",
            name: "What does Freeman Group Mining & Civil use CivDocs for?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "FGMC uses CivDocs for fast digital day dockets, prestarts, logbooks and timesheets, with SMS supervisor sign-off.",
            },
          },
        ],
      },
    ],
  },
};
