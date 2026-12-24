import type { Metadata } from 'next';
import ContentPage from '@/components/marketing/ContentPage';
import { integrationsXero } from '@/data/pages/integrations-xero';

const pageUrl = "https://www.civdocs.com.au/integrations/xero";

export const metadata: Metadata = {
  title: integrationsXero.title,
  description: integrationsXero.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: integrationsXero.title,
    description: integrationsXero.description,
    url: "https://www.civdocs.com.au/integrations/xero",
    type: 'website',
    siteName: 'CivDocs',
  },
  twitter: {
    card: 'summary_large_image',
    title: integrationsXero.title,
    description: integrationsXero.description,
  },
};

export default function Page() {
  return <ContentPage data={integrationsXero} />;
}
