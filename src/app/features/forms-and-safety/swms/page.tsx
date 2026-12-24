import ContentPage from '@/components/marketing/ContentPage';
import { featuresFormsAndSafetySwms } from '@/data/pages/features-forms-and-safety-swms';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresFormsAndSafetySwms);

export default function Page() {
  return <ContentPage data={featuresFormsAndSafetySwms} />;
}
