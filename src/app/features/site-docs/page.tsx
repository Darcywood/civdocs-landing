import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDocs } from '@/data/pages/features-site-docs';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDocs);

export default function Page() {
  return <ContentPage data={featuresSiteDocs} />;
}
