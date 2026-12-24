import ContentPage from '@/components/marketing/ContentPage';
import { industriesQuarriesMonthlyInvoicing } from '@/data/pages/industries-quarries-monthly-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesQuarriesMonthlyInvoicing);

export default function Page() {
  return <ContentPage data={industriesQuarriesMonthlyInvoicing} />;
}
