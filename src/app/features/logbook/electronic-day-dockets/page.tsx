import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookElectronicDayDockets } from '@/data/pages/features-logbook-electronic-day-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookElectronicDayDockets);

export default function Page() {
  return <ContentPage data={featuresLogbookElectronicDayDockets} />;
}
