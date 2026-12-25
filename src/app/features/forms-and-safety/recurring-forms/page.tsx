import ContentPage from '@/components/marketing/ContentPage';
import { featuresFormsAndSafetyRecurringForms } from '@/data/pages/features-forms-and-safety-recurring-forms';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresFormsAndSafetyRecurringForms);

export default function Page() {
  return <ContentPage data={featuresFormsAndSafetyRecurringForms} />;
}
