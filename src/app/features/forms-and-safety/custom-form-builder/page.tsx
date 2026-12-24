import ContentPage from '@/components/marketing/ContentPage';
import { featuresFormsAndSafetyCustomFormBuilder } from '@/data/pages/features-forms-and-safety-custom-form-builder';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresFormsAndSafetyCustomFormBuilder);

export default function Page() {
  return <ContentPage data={featuresFormsAndSafetyCustomFormBuilder} />;
}
