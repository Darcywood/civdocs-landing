import ContentPage from '@/components/marketing/ContentPage';
import { plantHireWetHireDockets } from '@/data/pages/plant-hire-wet-hire-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireWetHireDockets);

export default function Page() {
  return <ContentPage data={plantHireWetHireDockets} />;
}
