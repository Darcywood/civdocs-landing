import ContentPage from '@/components/marketing/ContentPage';
import { featuresQuarry } from '@/data/pages/features-quarry';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresQuarry);

export default function Page() {
  return <ContentPage data={featuresQuarry} />;
}
