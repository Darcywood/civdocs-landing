import ContentPage from '@/components/marketing/ContentPage';
import { plantHireCraneHireInvoicing } from '@/data/pages/plant-hire-crane-hire-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireCraneHireInvoicing);

export default function Page() {
  return <ContentPage data={plantHireCraneHireInvoicing} />;
}
