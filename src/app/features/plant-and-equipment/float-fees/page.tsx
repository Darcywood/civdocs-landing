import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentFloatFees } from '@/data/pages/features-plant-and-equipment-float-fees';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentFloatFees);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentFloatFees} />;
}
