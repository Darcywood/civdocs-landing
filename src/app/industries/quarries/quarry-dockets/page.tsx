import ContentPage from '@/components/marketing/ContentPage';
import { industriesQuarriesQuarryDockets } from '@/data/pages/industries-quarries-quarry-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesQuarriesQuarryDockets);

export default function Page() {
  return <ContentPage data={industriesQuarriesQuarryDockets} />;
}
