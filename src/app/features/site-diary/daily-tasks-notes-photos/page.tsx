import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDiaryDailyTasksNotesPhotos } from '@/data/pages/features-site-diary-daily-tasks-notes-photos';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDiaryDailyTasksNotesPhotos);

export default function Page() {
  return <ContentPage data={featuresSiteDiaryDailyTasksNotesPhotos} />;
}
