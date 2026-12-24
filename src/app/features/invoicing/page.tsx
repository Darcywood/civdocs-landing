import ContentPage from '@/components/marketing/ContentPage';
import { featuresInvoicing } from '@/data/pages/features-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresInvoicing);

export default function Page() {
  return <ContentPage data={featuresInvoicing} />;
}
