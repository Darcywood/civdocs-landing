import ContentPage from '@/components/marketing/ContentPage';
import { plantHireCraneHireDockets } from '@/data/pages/plant-hire-crane-hire-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireCraneHireDockets);

export default function Page() {
  return <ContentPage data={plantHireCraneHireDockets} />;
}
