import ContentPage from '@/components/marketing/ContentPage';
import { featuresPrestartsCustomPrestartsByMachineType } from '@/data/pages/features-prestarts-custom-prestarts-by-machine-type';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPrestartsCustomPrestartsByMachineType);

export default function Page() {
  return <ContentPage data={featuresPrestartsCustomPrestartsByMachineType} />;
}
