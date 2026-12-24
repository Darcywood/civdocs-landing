import ContentPage from '@/components/marketing/ContentPage';
import { featuresInvoicingDocketsAttached } from '@/data/pages/features-invoicing-dockets-attached';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresInvoicingDocketsAttached);

export default function Page() {
  return <ContentPage data={featuresInvoicingDocketsAttached} />;
}
