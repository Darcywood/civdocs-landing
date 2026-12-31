import type { Metadata } from 'next';
import type { ListPageData } from '@/data/list-pages/types';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const SITE = 'https://www.civdocs.com.au';

export function listPageMetadata(data: ListPageData): Metadata {
  const url = `${SITE}${data.path}`;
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
