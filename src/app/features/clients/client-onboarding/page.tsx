import ContentPage from '@/components/marketing/ContentPage';
import { featuresClientsClientOnboarding } from '@/data/pages/features-clients-client-onboarding';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresClientsClientOnboarding);

export default function Page() {
  return <ContentPage data={featuresClientsClientOnboarding} />;
}
