import ContentPage from '@/components/marketing/ContentPage';
import { plantHireMaintenanceAndServicing } from '@/data/pages/plant-hire-maintenance-and-servicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireMaintenanceAndServicing);

export default function Page() {
  return <ContentPage data={plantHireMaintenanceAndServicing} />;
}
