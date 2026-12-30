import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsPlantMaintenanceSoftwareAustralia } from '@/data/pages/civil-contractors-plant-maintenance-software-australia';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsPlantMaintenanceSoftwareAustralia);

export default function Page() {
  return <ContentPage data={civilContractorsPlantMaintenanceSoftwareAustralia} />;
}
