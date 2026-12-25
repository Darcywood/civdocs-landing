import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentLightVehicles } from '@/data/pages/features-plant-and-equipment-light-vehicles';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentLightVehicles);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentLightVehicles} />;
}
