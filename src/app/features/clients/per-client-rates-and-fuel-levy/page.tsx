import ContentPage from '@/components/marketing/ContentPage';
import { featuresClientsPerClientRatesAndFuelLevy } from '@/data/pages/features-clients-per-client-rates-and-fuel-levy';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresClientsPerClientRatesAndFuelLevy);

export default function Page() {
  return <ContentPage data={featuresClientsPerClientRatesAndFuelLevy} />;
}
