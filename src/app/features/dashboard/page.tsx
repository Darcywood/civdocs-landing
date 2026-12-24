import ContentPage from '@/components/marketing/ContentPage';
import { featuresDashboard } from '@/data/pages/features-dashboard';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresDashboard);

export default function Page() {
  return <ContentPage data={featuresDashboard} />;
}
