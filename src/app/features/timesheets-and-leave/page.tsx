import ContentPage from '@/components/marketing/ContentPage';
import { featuresTimesheetsAndLeave } from '@/data/pages/features-timesheets-and-leave';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresTimesheetsAndLeave);

export default function Page() {
  return <ContentPage data={featuresTimesheetsAndLeave} />;
}
