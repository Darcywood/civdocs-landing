import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const TITLE = 'Security and Data Protection | CivDocs';
const DESCRIPTION =
  'How CivDocs protects your data: hosted on Vercel and Supabase with the database in Sydney, encryption, backups, access controls and the providers we use.';
const URL = 'https://www.civdocs.com.au/security';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
};

const securityJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.civdocs.com.au/security#webpage',
      url: 'https://www.civdocs.com.au/security',
      name: 'Security and Data Protection | CivDocs',
      description:
        'How CivDocs protects your data: hosted on Vercel and Supabase with the database in Sydney, encryption, backups, access controls and the providers we use.',
      inLanguage: 'en-AU',
      isPartOf: {
        '@id': 'https://www.civdocs.com.au/#website',
      },
      about: {
        '@id': 'https://www.civdocs.com.au/#software',
      },
      breadcrumb: {
        '@id': 'https://www.civdocs.com.au/security#breadcrumb',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.civdocs.com.au/security#breadcrumb',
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
          name: 'Security',
          item: 'https://www.civdocs.com.au/security',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.civdocs.com.au/security#faq',
      inLanguage: 'en-AU',
      isPartOf: {
        '@id': 'https://www.civdocs.com.au/security#webpage',
      },
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Where is CivDocs data hosted?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'CivDocs is hosted on Vercel and Supabase, and the database is hosted in Sydney. Some of the services we use may store or process data outside Australia, as explained in our privacy policy.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is CivDocs data encrypted?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Data is encrypted in transit over HTTPS, and data stored with our hosting providers is encrypted at rest by those providers.',
          },
        },
        {
          '@type': 'Question',
          name: "How is our company's data kept separate in CivDocs?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Each company's data is kept separate at the database level, and we've checked and tested that separation.",
          },
        },
        {
          '@type': 'Question',
          name: 'Can CivDocs staff access our account?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "We only open a customer's account for support with that customer's permission.",
          },
        },
        {
          '@type': 'Question',
          name: 'How often is CivDocs data backed up?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We run nightly offsite backups of the database and uploaded files, and keep them for 30 days.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can we export our data after we leave CivDocs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'After termination, if you ask within 30 days, we will provide a reasonable opportunity to export your content, unless we are legally required to delete it sooner or continued access would create a security or legal risk. See our terms of service.',
          },
        },
        {
          '@type': 'Question',
          name: 'What happens to our data if we leave CivDocs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Account and organisation records are kept while the account or subscription is active, and for a reasonable period afterwards so we can close the account, resolve disputes, and meet legal obligations. If you request account deletion, we aim to process it within 7 days of a verified request, subject to backups and legal holds. Deleted data can remain in backups for up to 30 days. Billing records are kept for as long as required by tax and corporations law, generally up to 7 years.',
          },
        },
        {
          '@type': 'Question',
          name: 'Has CivDocs been penetration tested?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'An independent penetration test of CivDocs has been completed.',
          },
        },
        {
          '@type': 'Question',
          name: 'Is CivDocs ISO 27001 certified?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. CivDocs is working towards ISO 27001 and is not certified.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do we report a security issue or ask a security question?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Email support@civdocs.com.au. If you're reporting an issue, please include what you found and how to reproduce it, and don't access or share other customers' data.",
          },
        },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(securityJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}
