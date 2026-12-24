import ContentPage from '@/components/marketing/ContentPage';
import { featuresLogbook } from '@/data/pages/features-logbook';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresLogbook);

export default function Page() {
  return <ContentPage data={featuresLogbook} />;
}
