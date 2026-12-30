import ContentPage from '@/components/marketing/ContentPage';
import { plantHireDryHireInvoicing } from '@/data/pages/plant-hire-dry-hire-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireDryHireInvoicing);

export default function Page() {
  return <ContentPage data={plantHireDryHireInvoicing} />;
}
