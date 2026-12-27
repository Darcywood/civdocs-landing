import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentServiceHistory } from '@/data/pages/features-plant-and-equipment-service-history';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentServiceHistory);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentServiceHistory} />;
}
