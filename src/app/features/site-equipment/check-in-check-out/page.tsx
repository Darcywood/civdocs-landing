import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteEquipmentCheckInCheckOut } from '@/data/pages/features-site-equipment-check-in-check-out';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteEquipmentCheckInCheckOut);

export default function Page() {
  return <ContentPage data={featuresSiteEquipmentCheckInCheckOut} />;
}
