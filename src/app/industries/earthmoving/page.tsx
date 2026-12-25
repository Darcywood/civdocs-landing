import ContentPage from '@/components/marketing/ContentPage';
import { industriesEarthmoving } from '@/data/pages/industries-earthmoving';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesEarthmoving);

export default function Page() {
  return <ContentPage data={industriesEarthmoving} />;
}
