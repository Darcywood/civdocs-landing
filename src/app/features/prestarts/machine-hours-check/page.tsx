import ContentPage from '@/components/marketing/ContentPage';
import { featuresPrestartsMachineHoursCheck } from '@/data/pages/features-prestarts-machine-hours-check';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPrestartsMachineHoursCheck);

export default function Page() {
  return <ContentPage data={featuresPrestartsMachineHoursCheck} />;
}
