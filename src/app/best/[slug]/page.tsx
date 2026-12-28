import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ListPage from '@/components/list-pages/ListPage';
import { escapeJsonLd } from '@/components/compare/ComparisonJsonLd';
import { bestBySlug, bestPages } from '@/data/best';
import { listPageMetadata } from '@/lib/listPageMetadata';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return bestPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = bestBySlug[slug];
  if (!data) return {};
  return listPageMetadata(data);
}

export default async function BestSlugPage({ params }: Props) {
  const { slug } = await params;
  const data = bestBySlug[slug];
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
