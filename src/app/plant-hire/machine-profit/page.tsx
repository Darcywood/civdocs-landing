import ContentPage from '@/components/marketing/ContentPage';
import { plantHireMachineProfit } from '@/data/pages/plant-hire-machine-profit';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireMachineProfit);

export default function Page() {
  return <ContentPage data={plantHireMachineProfit} />;
}
