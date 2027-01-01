import ContentPage from '@/components/marketing/ContentPage';
import { plantHireEarthmovingDockets } from '@/data/pages/plant-hire-earthmoving-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireEarthmovingDockets);

export default function Page() {
  return <ContentPage data={plantHireEarthmovingDockets} />;
}
