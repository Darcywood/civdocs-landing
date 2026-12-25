import ContentPage from '@/components/marketing/ContentPage';
import { featuresSuppliers } from '@/data/pages/features-suppliers';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSuppliers);

export default function Page() {
  return <ContentPage data={featuresSuppliers} />;
}
