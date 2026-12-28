import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ListPage from '@/components/list-pages/ListPage';
import { escapeJsonLd } from '@/components/compare/ComparisonJsonLd';
import { alternativesBySlug, alternativesPages } from '@/data/alternatives';
import { listPageMetadata } from '@/lib/listPageMetadata';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return alternativesPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = alternativesBySlug[slug];
  if (!data) return {};
  return listPageMetadata(data);
}

export default async function AlternativesSlugPage({ params }: Props) {
  const { slug } = await params;
  const data = alternativesBySlug[slug];
  if (!data) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(data.jsonLd) }}
      />
      <ListPage data={data} />
    </>
  );
}
