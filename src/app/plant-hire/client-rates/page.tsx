import ContentPage from '@/components/marketing/ContentPage';
import { plantHireClientRates } from '@/data/pages/plant-hire-client-rates';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireClientRates);

export default function Page() {
  return <ContentPage data={plantHireClientRates} />;
}
