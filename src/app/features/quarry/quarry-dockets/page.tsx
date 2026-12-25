import ContentPage from '@/components/marketing/ContentPage';
import { featuresQuarryQuarryDockets } from '@/data/pages/features-quarry-quarry-dockets';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresQuarryQuarryDockets);

export default function Page() {
  return <ContentPage data={featuresQuarryQuarryDockets} />;
}
