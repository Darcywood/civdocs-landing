import ContentPage from '@/components/marketing/ContentPage';
import { featuresSiteDocsCsvToKmlSurveyFiles } from '@/data/pages/features-site-docs-csv-to-kml-survey-files';
import { contentPageMetadata } from '@/data/pages/metadata';

export const metadata = contentPageMetadata(featuresSiteDocsCsvToKmlSurveyFiles);

export default function Page() {
  return <ContentPage data={featuresSiteDocsCsvToKmlSurveyFiles} />;
}
