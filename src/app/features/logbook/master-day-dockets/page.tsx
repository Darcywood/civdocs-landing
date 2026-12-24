import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookMasterDayDockets } from '@/data/pages/features-logbook-master-day-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookMasterDayDockets);

export default function Page() {
  return <ContentPage data={featuresLogbookMasterDayDockets} />;
}
