import ContentPage from '@/components/marketing/ContentPage';
import { featuresEmployeesAndOnboarding } from '@/data/pages/features-employees-and-onboarding';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresEmployeesAndOnboarding);

export default function Page() {
  return <ContentPage data={featuresEmployeesAndOnboarding} />;
}
