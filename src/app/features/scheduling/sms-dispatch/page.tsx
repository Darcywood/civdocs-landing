import ContentPage from '@/components/marketing/ContentPage';
import { featuresSchedulingSmsDispatch } from '@/data/pages/features-scheduling-sms-dispatch';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSchedulingSmsDispatch);

export default function Page() {
  return <ContentPage data={featuresSchedulingSmsDispatch} />;
}
