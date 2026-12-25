import ContentPage from '@/components/marketing/ContentPage';
import { featuresInvoicingCivilProjects } from '@/data/pages/features-invoicing-civil-projects';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresInvoicingCivilProjects);

export default function Page() {
  return <ContentPage data={featuresInvoicingCivilProjects} />;
}
