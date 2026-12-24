import ContentPage from '@/components/marketing/ContentPage';
import { integrationsXeroInvoicing } from '@/data/pages/integrations-xero-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsXeroInvoicing);

export default function Page() {
  return <ContentPage data={integrationsXeroInvoicing} />;
}
