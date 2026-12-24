import ContentPage from '@/components/marketing/ContentPage';
import { integrationsQuickbooks } from '@/data/pages/integrations-quickbooks';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrationsQuickbooks);

export default function Page() {
  return <ContentPage data={integrationsQuickbooks} />;
}
