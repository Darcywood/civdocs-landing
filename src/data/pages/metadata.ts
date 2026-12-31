import type { Metadata } from 'next';
import type { ContentPageData } from '@/data/pages/types';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const SITE = 'https://www.civdocs.com.au';

export function contentPageMetadata(data: ContentPageData): Metadata {
  const pageUrl = `${SITE}${data.route}`;
  return {
    title: data.title,
    description: data.description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: data.title,
      description: data.description,
      url: pageUrl,
      type: 'website',
      siteName: 'CivDocs',
      locale: 'en_AU',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.description,
      images: [DEFAULT_TWITTER_IMAGE],
    },
  };
}
