import ContentPage from '@/components/marketing/ContentPage';
import { featuresJobs } from '@/data/pages/features-jobs';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresJobs);

export default function Page() {
  return <ContentPage data={featuresJobs} />;
}
