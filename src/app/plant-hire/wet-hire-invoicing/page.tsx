import ContentPage from '@/components/marketing/ContentPage';
import { plantHireWetHireInvoicing } from '@/data/pages/plant-hire-wet-hire-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireWetHireInvoicing);

export default function Page() {
  return <ContentPage data={plantHireWetHireInvoicing} />;
}
