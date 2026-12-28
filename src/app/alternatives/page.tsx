import type { Metadata } from 'next';
import ListPage from '@/components/list-pages/ListPage';
import { escapeJsonLd } from '@/components/compare/ComparisonJsonLd';
import { alternativesHub } from '@/data/alternatives';
import { listPageMetadata } from '@/lib/listPageMetadata';

export const metadata: Metadata = listPageMetadata(alternativesHub);

export default function AlternativesHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: escapeJsonLd(alternativesHub.jsonLd) }}
      />
      <ListPage data={alternativesHub} />
    </>
  );
}
