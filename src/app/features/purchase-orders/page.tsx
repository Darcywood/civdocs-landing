import ContentPage from '@/components/marketing/ContentPage';
import { featuresPurchaseOrders } from '@/data/pages/features-purchase-orders';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPurchaseOrders);

export default function Page() {
  return <ContentPage data={featuresPurchaseOrders} />;
}
