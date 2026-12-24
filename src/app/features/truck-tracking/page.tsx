import ContentPage from '@/components/marketing/ContentPage';
import { featuresTruckTracking } from '@/data/pages/features-truck-tracking';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresTruckTracking);

export default function Page() {
  return <ContentPage data={featuresTruckTracking} />;
}
