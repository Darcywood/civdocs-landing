import ContentPage from '@/components/marketing/ContentPage';
import { plantHireCraneOperatorTimesheetsAndAllowances } from '@/data/pages/plant-hire-crane-operator-timesheets-and-allowances';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(plantHireCraneOperatorTimesheetsAndAllowances);

export default function Page() {
  return <ContentPage data={plantHireCraneOperatorTimesheetsAndAllowances} />;
}
