import ContentPage from '@/components/marketing/ContentPage';
import { featuresTimesheetsAndLeaveLeaveRequests } from '@/data/pages/features-timesheets-and-leave-leave-requests';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresTimesheetsAndLeaveLeaveRequests);

export default function Page() {
  return <ContentPage data={featuresTimesheetsAndLeaveLeaveRequests} />;
}
