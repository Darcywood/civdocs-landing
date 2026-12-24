import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookDayDockets } from '@/data/pages/features-logbook-day-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookDayDockets);

export default function Page() {
  return <ContentPage data={featuresLogbookDayDockets} />;
}
