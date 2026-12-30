import ContentPage from '@/components/marketing/ContentPage';
import { plantHireHourlyPlantHireInvoicing } from '@/data/pages/plant-hire-hourly-plant-hire-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireHourlyPlantHireInvoicing);

export default function Page() {
  return <ContentPage data={plantHireHourlyPlantHireInvoicing} />;
}
