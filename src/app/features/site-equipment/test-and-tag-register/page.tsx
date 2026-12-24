import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteEquipmentTestAndTagRegister } from '@/data/pages/features-site-equipment-test-and-tag-register';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteEquipmentTestAndTagRegister);

export default function Page() {
  return <ContentPage data={featuresSiteEquipmentTestAndTagRegister} />;
}
