import ContentPage from '@/components/marketing/ContentPage';
import { featuresTruckTrackingQuarryInvoiceMatching } from '@/data/pages/features-truck-tracking-quarry-invoice-matching';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresTruckTrackingQuarryInvoiceMatching);

export default function Page() {
  return <ContentPage data={featuresTruckTrackingQuarryInvoiceMatching} />;
}
