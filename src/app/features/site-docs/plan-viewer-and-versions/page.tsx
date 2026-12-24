import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDocsPlanViewerAndVersions } from '@/data/pages/features-site-docs-plan-viewer-and-versions';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDocsPlanViewerAndVersions);

export default function Page() {
  return <ContentPage data={featuresSiteDocsPlanViewerAndVersions} />;
}
