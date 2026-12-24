import ContentPage from '@/components/marketing/ContentPage';
import { civilContractorsTimesheets } from '@/data/pages/civil-contractors-timesheets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(civilContractorsTimesheets);

export default function Page() {
  return <ContentPage data={civilContractorsTimesheets} />;
}
