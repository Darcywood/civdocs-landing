import type { Metadata } from 'next';
import MarketingJsonLd from '@/components/marketing/MarketingJsonLd';
import CsvToKmlPageContent from './_components/CsvToKmlPageContent';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const PAGE_URL = 'https://www.civdocs.com.au/free-tools/csv-to-kml';
const TITLE = 'Free CSV to KML Converter for Surveyors | CivDocs';
const DESCRIPTION =
  'Convert survey control points from CSV to Google Earth KML in seconds. See every peg on satellite imagery before you get on site. Free, no account required. Supports GDA2020 and GDA94.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'website',
    siteName: 'CivDocs',
    locale: 'en_AU',
  
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function CsvToKmlPage() {
  return (
    <>
      <MarketingJsonLd
        path="/free-tools/csv-to-kml"
        name={TITLE}
        description={DESCRIPTION}
        breadcrumbs={[
          { name: 'CivDocs', path: '/' },
          { name: 'Free tools', path: '/free-tools' },
          { name: 'CSV to KML', path: '/free-tools/csv-to-kml' },
        ]}
      />
      <CsvToKmlPageContent />
    </>
  );
}
