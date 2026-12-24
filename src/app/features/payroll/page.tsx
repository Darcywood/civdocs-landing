import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { featuresPayroll } from '@/data/pages/features-payroll';

const pageUrl = "https://www.civdocs.com.au/features/payroll";

export const metadata: Metadata = {
  title: featuresPayroll.title,
  description: featuresPayroll.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: featuresPayroll.title,
    description: featuresPayroll.description,
    url: "https://www.civdocs.com.au/features/payroll",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: featuresPayroll.title,
    description: featuresPayroll.description,
  },
};

export default function Page() {
  return <ContentPage data={featuresPayroll} />;
}
