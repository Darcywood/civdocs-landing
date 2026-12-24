import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentAttachments } from '@/data/pages/features-plant-and-equipment-attachments';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentAttachments);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentAttachments} />;
}
