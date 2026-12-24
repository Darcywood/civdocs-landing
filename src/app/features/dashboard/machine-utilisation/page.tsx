import ContentPage from '@/components/marketing/ContentPage';
import { featuresDashboardMachineUtilisation } from '@/data/pages/features-dashboard-machine-utilisation';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresDashboardMachineUtilisation);

export default function Page() {
  return <ContentPage data={featuresDashboardMachineUtilisation} />;
}
