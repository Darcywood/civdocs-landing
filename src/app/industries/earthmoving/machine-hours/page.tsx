import ContentPage from '@/components/marketing/ContentPage';
import { industriesEarthmovingMachineHours } from '@/data/pages/industries-earthmoving-machine-hours';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesEarthmovingMachineHours);

export default function Page() {
  return <ContentPage data={industriesEarthmovingMachineHours} />;
}
