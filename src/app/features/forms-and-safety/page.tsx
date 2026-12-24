import ContentPage from '@/components/marketing/ContentPage';
import { featuresFormsAndSafety } from '@/data/pages/features-forms-and-safety';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresFormsAndSafety);

export default function Page() {
  return <ContentPage data={featuresFormsAndSafety} />;
}
