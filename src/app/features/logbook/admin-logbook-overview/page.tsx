import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookAdminLogbookOverview } from '@/data/pages/features-logbook-admin-logbook-overview';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookAdminLogbookOverview);

export default function Page() {
  return <ContentPage data={featuresLogbookAdminLogbookOverview} />;
}
