import ContentPage from '@/components/marketing/ContentPage';
import { featuresJobsMaterialsAndCharges } from '@/data/pages/features-jobs-materials-and-charges';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresJobsMaterialsAndCharges);

export default function Page() {
  return <ContentPage data={featuresJobsMaterialsAndCharges} />;
}
