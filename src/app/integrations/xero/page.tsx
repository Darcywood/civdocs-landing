import ContentPage from '@/components/marketing/ContentPage';
import { integrationsXero } from '@/data/pages/integrations-xero';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsXero);

export default function Page() {
  return <ContentPage data={integrationsXero} />;
}
