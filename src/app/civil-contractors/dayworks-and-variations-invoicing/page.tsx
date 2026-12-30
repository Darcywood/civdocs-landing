import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsDayworksAndVariationsInvoicing } from '@/data/pages/civil-contractors-dayworks-and-variations-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsDayworksAndVariationsInvoicing);

export default function Page() {
  return <ContentPage data={civilContractorsDayworksAndVariationsInvoicing} />;
}
