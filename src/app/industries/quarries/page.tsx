import ContentPage from '@/components/marketing/ContentPage';
import { industriesQuarries } from '@/data/pages/industries-quarries';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesQuarries);

export default function Page() {
  return <ContentPage data={industriesQuarries} />;
}
