import ContentPage from '@/components/marketing/ContentPage';
import { featuresTruckTrackingLoadsToProjectQuantities } from '@/data/pages/features-truck-tracking-loads-to-project-quantities';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresTruckTrackingLoadsToProjectQuantities);

export default function Page() {
  return <ContentPage data={featuresTruckTrackingLoadsToProjectQuantities} />;
}
