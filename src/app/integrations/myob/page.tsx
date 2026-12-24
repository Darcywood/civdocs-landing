import ContentPage from '@/components/marketing/ContentPage';
import { integrationsMyob } from '@/data/pages/integrations-myob';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsMyob);

export default function Page() {
  return <ContentPage data={integrationsMyob} />;
}
