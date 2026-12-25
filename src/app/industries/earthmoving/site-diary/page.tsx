import ContentPage from '@/components/marketing/ContentPage';
import { industriesEarthmovingSiteDiary } from '@/data/pages/industries-earthmoving-site-diary';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesEarthmovingSiteDiary);

export default function Page() {
  return <ContentPage data={industriesEarthmovingSiteDiary} />;
}
