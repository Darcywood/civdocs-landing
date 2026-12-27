import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentMaintenance } from '@/data/pages/features-plant-and-equipment-maintenance';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentMaintenance);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentMaintenance} />;
}
