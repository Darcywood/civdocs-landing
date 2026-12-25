import ContentPage from '@/components/marketing/ContentPage';
import { featuresPipelineLeads } from '@/data/pages/features-pipeline-leads';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresPipelineLeads);

export default function Page() {
  return <ContentPage data={featuresPipelineLeads} />;
}
