import ContentPage from '@/components/marketing/ContentPage';
import { industriesEarthmovingEquipmentMaintenanceSoftware } from '@/data/pages/industries-earthmoving-equipment-maintenance-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesEarthmovingEquipmentMaintenanceSoftware);

export default function Page() {
  return <ContentPage data={industriesEarthmovingEquipmentMaintenanceSoftware} />;
}
