import ContentPage from '@/components/marketing/ContentPage';
import { featuresPrestartsPrestartDefectManagement } from '@/data/pages/features-prestarts-prestart-defect-management';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPrestartsPrestartDefectManagement);

export default function Page() {
  return <ContentPage data={featuresPrestartsPrestartDefectManagement} />;
}
