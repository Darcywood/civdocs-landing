import ContentPage from '@/components/marketing/ContentPage';
import { industriesEarthmovingSurveyAndMachineControl } from '@/data/pages/industries-earthmoving-survey-and-machine-control';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(industriesEarthmovingSurveyAndMachineControl);

export default function Page() {
  return <ContentPage data={industriesEarthmovingSurveyAndMachineControl} />;
}
