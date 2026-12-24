import ContentPage from '@/components/marketing/ContentPage';
import { featuresScheduling } from '@/data/pages/features-scheduling';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresScheduling);

export default function Page() {
  return <ContentPage data={featuresScheduling} />;
}
