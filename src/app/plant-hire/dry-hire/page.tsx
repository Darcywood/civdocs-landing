import ContentPage from '@/components/marketing/ContentPage';
import { plantHireDryHire } from '@/data/pages/plant-hire-dry-hire';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireDryHire);

export default function Page() {
  return <ContentPage data={plantHireDryHire} />;
}
