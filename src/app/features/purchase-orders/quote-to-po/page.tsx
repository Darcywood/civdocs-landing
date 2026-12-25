import ContentPage from '@/components/marketing/ContentPage';
import { featuresPurchaseOrdersQuoteToPo } from '@/data/pages/features-purchase-orders-quote-to-po';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPurchaseOrdersQuoteToPo);

export default function Page() {
  return <ContentPage data={featuresPurchaseOrdersQuoteToPo} />;
}
