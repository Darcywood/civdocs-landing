import ContentPage from '@/components/marketing/ContentPage';
import { featuresClients } from '@/data/pages/features-clients';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresClients);

export default function Page() {
  return <ContentPage data={featuresClients} />;
}
