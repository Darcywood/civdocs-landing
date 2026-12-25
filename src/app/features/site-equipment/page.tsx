import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteEquipment } from '@/data/pages/features-site-equipment';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteEquipment);

export default function Page() {
  return <ContentPage data={featuresSiteEquipment} />;
}
