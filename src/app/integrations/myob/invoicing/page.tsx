import ContentPage from '@/components/marketing/ContentPage';
import { integrationsMyobInvoicing } from '@/data/pages/integrations-myob-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsMyobInvoicing);

export default function Page() {
  return <ContentPage data={integrationsMyobInvoicing} />;
}
