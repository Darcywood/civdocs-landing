import ContentPage from '@/components/marketing/ContentPage';
import { featuresDashboardReadyToClaimAndInvoice } from '@/data/pages/features-dashboard-ready-to-claim-and-invoice';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresDashboardReadyToClaimAndInvoice);

export default function Page() {
  return <ContentPage data={featuresDashboardReadyToClaimAndInvoice} />;
}
