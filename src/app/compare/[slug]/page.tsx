import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { comparisons, comparisonsBySlug } from '@/data/comparisons/index';
import ComparisonPage from '@/components/compare/ComparisonPage';
import { buildComparisonJsonLd, escapeJsonLd } from '@/components/compare/ComparisonJsonLd';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = comparisonsBySlug[slug];
  if (!data) return {};

  const url = `https://www.civdocs.com.au/compare/${slug}`;
  return {
    title: data.titleTag,
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: data.titleTag,
      description: data.metaDescription,
      url,
      type: 'article',
      siteName: 'CivDocs',
      locale: 'en_AU',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.titleTag,
      description: data.metaDescription,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}

export default async function ComparisonSlugPage({ params }: Props) {
  const { slug } = await params;
  const data = comparisonsBySlug[slug];
  if (!data) notFound();

  const pageUrl = `https://www.civdocs.com.au/compare/${slug}`;
  const jsonLd = data.jsonLd ? escapeJsonLd(data.jsonLd) : buildComparisonJsonLd({ data, pageUrl });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <ComparisonPage data={data} />
    </>
  );
}
