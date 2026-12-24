import ContentPage from '@/components/marketing/ContentPage';
import { plantHireEndOfMonthInvoicing } from '@/data/pages/plant-hire-end-of-month-invoicing';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireEndOfMonthInvoicing);

export default function Page() {
  return <ContentPage data={plantHireEndOfMonthInvoicing} />;
}
