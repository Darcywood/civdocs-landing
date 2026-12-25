import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbookOvertimeAndRateTypes } from '@/data/pages/features-logbook-overtime-and-rate-types';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbookOvertimeAndRateTypes);

export default function Page() {
  return <ContentPage data={featuresLogbookOvertimeAndRateTypes} />;
}
