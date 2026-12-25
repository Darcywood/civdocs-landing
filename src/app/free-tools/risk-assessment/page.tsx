import type { Metadata } from 'next';
import RiskAssessmentPageContent from './_components/RiskAssessmentPageContent';

const PAGE_URL = 'https://www.civdocs.com.au/free-tools/risk-assessment';

export const metadata: Metadata = {
  title: 'Free Machine Risk Assessment Generator | CivDocs',
  description:
    'Free machine risk assessment generator for Australian civil contractors. Create a compliant plant risk assessment in minutes. Covers excavators, graders, rollers and more.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Free Machine Risk Assessment Generator | CivDocs',
    description:
      'Free machine risk assessment generator for Australian civil contractors. Create a compliant plant risk assessment in minutes. Covers excavators, graders, rollers and more.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
    images: [
      {
        url: '/og/risk-assessment-v4.png',
        width: 1200,
        height: 627,
        alt: 'CivDocs free machine risk assessment generator',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Machine Risk Assessment Generator | CivDocs',
    description:
      'Free machine risk assessment generator for Australian civil contractors. Create a compliant plant risk assessment in minutes.',
    images: ['/og/risk-assessment-v4.png'],
  },
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Free Machine Risk Assessment Generator',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  url: PAGE_URL,
  description:
    'Free machine risk assessment generator for Australian civil contractors. Create a plant risk assessment PDF for excavators, graders, rollers, posi tracks and trucks.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'AUD',
  },
  provider: {
    '@type': 'Organization',
    name: 'CivDocs',
    url: 'https://www.civdocs.com.au',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'CivDocs',
      item: 'https://www.civdocs.com.au',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Free tools',
      item: 'https://www.civdocs.com.au/free-tools',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Free Machine Risk Assessment Generator',
      item: PAGE_URL,
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Is the CivDocs machine risk assessment generator free?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The CivDocs machine risk assessment generator is free. Answer a few questions about the machine and download a plant risk assessment PDF. There is no account and no charge for the report.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a machine risk assessment?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A machine risk assessment is a structured document that identifies hazards associated with operating a specific piece of plant, evaluates the level of risk, and sets out control measures to reduce that risk to an acceptable level. For civil contractors, this typically covers items like excavators, graders, rollers, posi tracks and trucks. Principal contractors and safety auditors commonly request a plant risk assessment before a machine mobilises to site. CivDocs generates a full machine risk assessment template in minutes: hazard identification, risk matrix, control measures, and standards references included.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do I need a risk assessment for every machine on site?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In practice, yes. Each machine on a civil or earthmoving site should have its own plant risk assessment. Hazards, operating context, and control measures differ between machine types and even between individual units. A principal contractor or safety auditor will typically ask to see a separate assessment per machine, not a generic document copied from another job. CivDocs lets you generate a compliant, machine-specific risk assessment for each unit in your fleet, free of charge.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is this different from a SWMS?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A SWMS (Safe Work Method Statement) describes how a specific high-risk construction task will be carried out safely. It is task-focused. A machine risk assessment is plant-focused: it documents the hazards inherent to operating that machine, regardless of which task it is performing on any given day. On most civil sites you need both. CivDocs generates the machine risk assessment; your SWMS covers the task-specific safe work method for each job.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a professional risk assessment normally cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'WHS consultants typically charge $250 to $400 per machine for a professional plant risk assessment in Australia. For a contractor running five or more machines, that adds up quickly, and assessments need to be updated when machines change or controls are revised. CivDocs offers a free machine risk assessment generator that produces a structured, audit-ready PDF in under five minutes, with no consultant fees.',
      },
    },
  ],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to generate a free machine risk assessment with CivDocs',
  description:
    'Create a compliant plant risk assessment for Australian civil contractors in minutes using the CivDocs free generator.',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Enter Machine Details',
      text: 'Enter your machine identification details: type, make, model, and operating context.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Answer Compliance Questions',
      text: 'Answer compliance questions about your machine specs and safety controls.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'System Generates the Report',
      text: 'CivDocs generates a structured risk management report with hazard identification, risk matrix, and control measures.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Download Your PDF',
      text: 'Download your completed plant risk assessment PDF, ready for site audits and principal contractors.',
    },
  ],
};

export default function RiskAssessmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <RiskAssessmentPageContent />
    </>
  );
}
