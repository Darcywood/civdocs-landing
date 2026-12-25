import ContentPage from '@/components/marketing/ContentPage';
import { integrationsXeroPurchaseOrders } from '@/data/pages/integrations-xero-purchase-orders';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsXeroPurchaseOrders);

export default function Page() {
  return <ContentPage data={integrationsXeroPurchaseOrders} />;
}
