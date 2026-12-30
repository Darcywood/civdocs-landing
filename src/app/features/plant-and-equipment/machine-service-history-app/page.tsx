import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentMachineServiceHistoryApp } from '@/data/pages/features-plant-and-equipment-machine-service-history-app';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentMachineServiceHistoryApp);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentMachineServiceHistoryApp} />;
}
