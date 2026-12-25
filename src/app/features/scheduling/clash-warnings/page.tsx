import ContentPage from '@/components/marketing/ContentPage';
import { featuresSchedulingClashWarnings } from '@/data/pages/features-scheduling-clash-warnings';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSchedulingClashWarnings);

export default function Page() {
  return <ContentPage data={featuresSchedulingClashWarnings} />;
}
