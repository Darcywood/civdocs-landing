import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsHourlyWorkInvoicing } from '@/data/pages/civil-contractors-hourly-work-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsHourlyWorkInvoicing);

export default function Page() {
  return <ContentPage data={civilContractorsHourlyWorkInvoicing} />;
}
