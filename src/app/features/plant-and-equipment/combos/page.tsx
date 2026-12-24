import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentCombos } from '@/data/pages/features-plant-and-equipment-combos';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentCombos);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentCombos} />;
}
