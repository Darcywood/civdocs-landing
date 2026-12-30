import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsInvoicingSoftware } from '@/data/pages/civil-contractors-invoicing-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsInvoicingSoftware);

export default function Page() {
  return <ContentPage data={civilContractorsInvoicingSoftware} />;
}
