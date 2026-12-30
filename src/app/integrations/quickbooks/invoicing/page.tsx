import ContentPage from '@/components/marketing/ContentPage';
import { integrationsQuickbooksInvoicing } from '@/data/pages/integrations-quickbooks-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsQuickbooksInvoicing);

export default function Page() {
  return <ContentPage data={integrationsQuickbooksInvoicing} />;
}
