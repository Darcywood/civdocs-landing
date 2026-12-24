import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentServiceReminders } from '@/data/pages/features-plant-and-equipment-service-reminders';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentServiceReminders);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentServiceReminders} />;
}
