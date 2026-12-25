import ContentPage from '@/components/marketing/ContentPage';
import { featuresFormsAndSafetyMachineDocuments } from '@/data/pages/features-forms-and-safety-machine-documents';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresFormsAndSafetyMachineDocuments);

export default function Page() {
  return <ContentPage data={featuresFormsAndSafetyMachineDocuments} />;
}
