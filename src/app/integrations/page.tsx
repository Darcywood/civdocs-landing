import ContentPage from '@/components/marketing/ContentPage';
import { integrations } from '@/data/pages/integrations';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(integrations);

export default function Page() {
  return <ContentPage data={integrations} />;
}
