import type { Metadata } from 'next';
import CsvToKmlPageContent from './_components/CsvToKmlPageContent';

const PAGE_URL = 'https://www.civdocs.com.au/free-tools/csv-to-kml';

export const metadata: Metadata = {
  title: 'Free CSV to KML Converter for Surveyors — CivDocs',
  description: 'Convert survey control points from CSV to Google Earth KML in seconds. See every peg on satellite imagery before you get on site. Free, no account required. Supports GDA2020 and GDA94.',
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Free CSV to KML Converter for Surveyors — CivDocs',
    description:
      'Convert survey control points from CSV to Google Earth KML in seconds. See every peg on satellite imagery before you get on site. Free, no account required. Supports GDA2020 and GDA94.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'CivDocs',
  },
};

export default function CsvToKmlPage() {
  return <CsvToKmlPageContent />;
}
