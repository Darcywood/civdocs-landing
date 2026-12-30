import ContentPage from '@/components/marketing/ContentPage';
import { plantHireOperatedPlantHireSoftware } from '@/data/pages/plant-hire-operated-plant-hire-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireOperatedPlantHireSoftware);

export default function Page() {
  return <ContentPage data={plantHireOperatedPlantHireSoftware} />;
}
