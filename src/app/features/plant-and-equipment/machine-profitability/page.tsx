import ContentPage from '@/components/marketing/ContentPage';
import { featuresPlantAndEquipmentMachineProfitability } from '@/data/pages/features-plant-and-equipment-machine-profitability';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPlantAndEquipmentMachineProfitability);

export default function Page() {
  return <ContentPage data={featuresPlantAndEquipmentMachineProfitability} />;
}
