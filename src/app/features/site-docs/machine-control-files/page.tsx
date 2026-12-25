import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDocsMachineControlFiles } from '@/data/pages/features-site-docs-machine-control-files';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDocsMachineControlFiles);

export default function Page() {
  return <ContentPage data={featuresSiteDocsMachineControlFiles} />;
}
