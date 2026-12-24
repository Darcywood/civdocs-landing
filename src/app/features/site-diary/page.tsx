import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDiary } from '@/data/pages/features-site-diary';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDiary);

export default function Page() {
  return <ContentPage data={featuresSiteDiary} />;
}
