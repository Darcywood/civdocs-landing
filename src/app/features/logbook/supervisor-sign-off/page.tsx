import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookSupervisorSignOff } from '@/data/pages/features-logbook-supervisor-sign-off';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookSupervisorSignOff);

export default function Page() {
  return <ContentPage data={featuresLogbookSupervisorSignOff} />;
}
