import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentTrucksAndTrailers } from '@/data/pages/features-plant-and-equipment-trucks-and-trailers';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentTrucksAndTrailers);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentTrucksAndTrailers} />;
}
