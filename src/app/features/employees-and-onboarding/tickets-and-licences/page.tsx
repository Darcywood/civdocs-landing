import ContentPage from '@/components/marketing/ContentPage';
import { featuresEmployeesAndOnboardingTicketsAndLicences } from '@/data/pages/features-employees-and-onboarding-tickets-and-licences';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresEmployeesAndOnboardingTicketsAndLicences);

export default function Page() {
  return <ContentPage data={featuresEmployeesAndOnboardingTicketsAndLicences} />;
}
