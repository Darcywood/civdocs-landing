import ContentPage from '@/components/marketing/ContentPage';
import { featuresInvoicingNoDoubleBilling } from '@/data/pages/features-invoicing-no-double-billing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresInvoicingNoDoubleBilling);

export default function Page() {
  return <ContentPage data={featuresInvoicingNoDoubleBilling} />;
}
