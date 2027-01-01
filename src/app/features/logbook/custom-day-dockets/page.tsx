import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookCustomDayDockets } from '@/data/pages/features-logbook-custom-day-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookCustomDayDockets);

export default function Page() {
  return <ContentPage data={featuresLogbookCustomDayDockets} />;
}
