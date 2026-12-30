import ContentPage from '@/components/marketing/ContentPage';
import { plantHireEarthmovingInvoicingSoftware } from '@/data/pages/plant-hire-earthmoving-invoicing-software';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireEarthmovingInvoicingSoftware);

export default function Page() {
  return <ContentPage data={plantHireEarthmovingInvoicingSoftware} />;
}
