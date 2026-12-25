import ContentPage from '@/components/marketing/ContentPage';
import { featuresEmployeesAndOnboardingEmployeeOnboarding } from '@/data/pages/features-employees-and-onboarding-employee-onboarding';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresEmployeesAndOnboardingEmployeeOnboarding);

export default function Page() {
  return <ContentPage data={featuresEmployeesAndOnboardingEmployeeOnboarding} />;
}
