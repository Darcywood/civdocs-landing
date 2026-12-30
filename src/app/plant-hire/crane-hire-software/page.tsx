import ContentPage from '@/components/marketing/ContentPage';
import { plantHireCraneHireSoftware } from '@/data/pages/plant-hire-crane-hire-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireCraneHireSoftware);

export default function Page() {
  return <ContentPage data={plantHireCraneHireSoftware} />;
}
