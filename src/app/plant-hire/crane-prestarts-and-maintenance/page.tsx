import ContentPage from '@/components/marketing/ContentPage';
import { plantHireCranePrestartsAndMaintenance } from '@/data/pages/plant-hire-crane-prestarts-and-maintenance';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireCranePrestartsAndMaintenance);

export default function Page() {
  return <ContentPage data={plantHireCranePrestartsAndMaintenance} />;
}
