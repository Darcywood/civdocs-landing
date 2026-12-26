const SITE = 'https://www.civdocs.com.au';

export interface MarketingBreadcrumb {
  name: string;
  path: string;
}

export default function MarketingJsonLd({
  path,
  name,
  description,
  breadcrumbs,
}: {
  path: string;
  name: string;
  description: string;
  breadcrumbs?: MarketingBreadcrumb[];
}) {
  const url = path === '/' ? SITE : `${SITE}${path}`;
  const crumbs = breadcrumbs ?? [
    { name: 'CivDocs', path: '/' },
    { name, path },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': `${SITE}/#website` },
        about: { '@id': `${SITE}/#software` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.path === '/' ? SITE : `${SITE}${crumb.path}`,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
    />
  );
}
