import type { Metadata } from 'next';
import Header from '@/components/Header';
import BuildPageContent from './_components/BuildPageContent';
import { DEFAULT_OG_IMAGE, DEFAULT_TWITTER_IMAGE } from '@/lib/defaultSocialImage';

const PAGE_URL = 'https://www.civdocs.com.au/free-tools/risk-assessment/build';

export const metadata: Metadata = {
  title: 'Build Risk Assessment — CivDocs',
  description: 'Build your machine risk management report. Enter machine details, specs, and answer compliance questions.',
  robots: { index: false, follow: true },
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: 'Build Risk Assessment — CivDocs',
    description: 'Build your machine risk management report. Enter machine details, specs, and answer compliance questions.',
    url: PAGE_URL,
    type: 'website',
    siteName: 'CivDocs',
  
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function RiskAssessmentBuildPage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Header />
      <BuildPageContent />
    </div>
  );
}
