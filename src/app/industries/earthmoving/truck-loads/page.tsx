import ContentPage from '@/components/marketing/ContentPage';
import { industriesEarthmovingTruckLoads } from '@/data/pages/industries-earthmoving-truck-loads';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesEarthmovingTruckLoads);

export default function Page() {
  return <ContentPage data={industriesEarthmovingTruckLoads} />;
}
