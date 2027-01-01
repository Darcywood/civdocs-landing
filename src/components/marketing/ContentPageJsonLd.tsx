import type { ContentPageData } from '@/data/pages/types';

const SITE = 'https://www.civdocs.com.au';

const SOFTWARE_DESCRIPTION =
  'Australian software for civil contractors and plant hire companies: logbooks, day dockets, prestarts, timesheets, payroll with automatic EBA and CFMEU allowances, invoicing, plant and equipment, and job costs.';

function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path;
  if (path === '/') return SITE;
  return `${SITE}${path}`;
}

export function buildContentPageJsonLd(data: ContentPageData): string {
  if (data.jsonLd) {
    return JSON.stringify(data.jsonLd);
  }
  const pageUrl = absoluteUrl(data.route);
  const breadcrumbItems = data.breadcrumb
    .filter((item) => item.href || (item.name !== 'Features' && item.name !== 'Industries'))
    .map((item, index, items) => {
      const isLast = index === items.length - 1;
      const itemUrl = item.href ? absoluteUrl(item.href) : isLast ? pageUrl : undefined;
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        ...(itemUrl ? { item: itemUrl } : {}),
      };
    });

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: data.title,
      description: data.description,
      dateModified: data.dateModified,
      inLanguage: 'en-AU',
      isPartOf: {
        '@id': `${SITE}/#website`,
      },
      about: {
        '@id': `${SITE}/#software`,
      },
      breadcrumb: {
        '@id': `${pageUrl}#breadcrumb`,
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE}/#software`,
      name: 'CivDocs',
      url: SITE,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      description: SOFTWARE_DESCRIPTION,
      publisher: {
        '@id': `${SITE}/#organization`,
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: data.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
        },
      })),
    },
  ];

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

export default function ContentPageJsonLd({ data }: { data: ContentPageData }) {
  const jsonLd = buildContentPageJsonLd(data).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd }}
    />
  );
}
