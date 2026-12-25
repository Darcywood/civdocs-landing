import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDiaryDocketPhotos } from '@/data/pages/features-site-diary-docket-photos';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDiaryDocketPhotos);

export default function Page() {
  return <ContentPage data={featuresSiteDiaryDocketPhotos} />;
}
