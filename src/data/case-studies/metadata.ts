import type { Metadata } from 'next';
import type { CaseStudyData } from '@/data/case-studies/types';

const SITE = 'https://www.civdocs.com.au';

export function caseStudyMetadata(data: CaseStudyData): Metadata {
  const pageUrl = `${SITE}${data.route}`;
  const image = data.ogImage
    ? data.ogImage.startsWith('http')
      ? data.ogImage
      : `${SITE}${data.ogImage}`
    : undefined;

  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: data.title,
      description: data.description,
      url: pageUrl,
      type: 'article',
      siteName: 'CivDocs',
      locale: 'en_AU',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
    },
  };
}

export function caseStudiesHubMetadata(): Metadata {
  const pageUrl = `${SITE}/case-studies`;
  const title = 'CivDocs Case Studies: Civil and Plant Hire Customers | CivDocs';
  const description =
    'Real CivDocs customers across Australia, from grader hire to earthworks and traffic services, and how they run dockets, prestarts, invoicing and payroll.';

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      url: pageUrl,
      type: 'website',
      siteName: 'CivDocs',
      locale: 'en_AU',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
