import ContentPage from '@/components/marketing/ContentPage';
import { plantHireEarthmovingEquipmentHireSoftware } from '@/data/pages/plant-hire-earthmoving-equipment-hire-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireEarthmovingEquipmentHireSoftware);

export default function Page() {
  return <ContentPage data={plantHireEarthmovingEquipmentHireSoftware} />;
}
