import ContentPage from '@/components/marketing/ContentPage';
import { industriesQuarriesPerClientPricing } from '@/data/pages/industries-quarries-per-client-pricing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesQuarriesPerClientPricing);

export default function Page() {
  return <ContentPage data={industriesQuarriesPerClientPricing} />;
}
