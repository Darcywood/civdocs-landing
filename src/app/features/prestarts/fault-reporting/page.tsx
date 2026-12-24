import ContentPage from '@/components/marketing/ContentPage';
import { featuresPrestartsFaultReporting } from '@/data/pages/features-prestarts-fault-reporting';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPrestartsFaultReporting);

export default function Page() {
  return <ContentPage data={featuresPrestartsFaultReporting} />;
}
