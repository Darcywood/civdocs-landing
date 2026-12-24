import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipment } from '@/data/pages/features-plant-and-equipment';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipment);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipment} />;
}
