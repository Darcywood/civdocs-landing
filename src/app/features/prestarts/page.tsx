import ContentPage from '@/components/marketing/ContentPage';
import { featuresPrestarts } from '@/data/pages/features-prestarts';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPrestarts);

export default function Page() {
  return <ContentPage data={featuresPrestarts} />;
}
